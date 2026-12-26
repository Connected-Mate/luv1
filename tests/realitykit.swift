// Closed standard LUV1 with or without the phone kit (French or English).
// Run with swift tests/realitykit.swift /path/to/ANY-LUV1.usdz
import Foundation
import RealityKit

enum Failure: Error {
    case usage
    case missingChoice(String)
    case wrongGeometry(String)
    case missingMaterial(String)
}

@MainActor
func checkDefaultFile(_ url: URL) async throws {
    // Bootstrap the RealityKit engine on the main actor before loading its catalog.
    let original = try await Entity(contentsOf: url)
    let envelope = original.visualBounds(relativeTo: nil)
    let size = envelope.extents
    // Closed model, ball joints centred. Match the precise web vertex bounds.
    guard abs(size.x - 2.143) < 0.005, abs(size.y - 1.284) < 0.005, abs(size.z - 0.777) < 0.005 else {
        throw Failure.wrongGeometry("Dimensions initiales de la version standard")
    }
    // Validate what the native loader has actually bound. A well-formed
    // PreviewSurface alone is insufficient if a texture is ignored.
    var paint = 0, shaded = 0, tyres = 0, discs = 0
    func inspect(_ piece: Entity) {
        for case let m as PhysicallyBasedMaterial in piece.components[ModelComponent.self]?.materials ?? [] {
            let normal = m.normal.texture?.resource.width
            let roughness = m.roughness.texture?.resource.width
            if m.ambientOcclusion.texture?.resource.width == 2 { shaded += 1 }
            if normal == 1024, roughness == 1024, m.metallic.texture?.resource.width == 1024,
               m.roughness.scale == 1, m.metallic.scale == 1 { paint += 1 }
            if normal == 2304, roughness == 2304, m.baseColor.texture?.resource.width == 2304,
               m.ambientOcclusion.texture != nil { tyres += 1 }
            if normal == 768, roughness == 768, m.metallic.scale > 0.8 { discs += 1 }
        }
        for child in piece.children { inspect(child) }
    }
    inspect(original)
    guard paint == 2 else { throw Failure.missingMaterial("Vernis des deux panneaux") }
    guard tyres == 2, discs == 2 else { throw Failure.missingMaterial("Flancs, rainures et pistes de freinage") }
    guard shaded > 100 else { throw Failure.missingMaterial("Ombres de proximité") }
    let catalog = try await Entity.ConfigurationCatalog(from: url)
    let sets = catalog.configurationSets
    let english = sets["Left_door"] != nil
    let mirrors = english ? "Mirrors" : "Retroviseurs"
    let off = english ? "Off" : "Sans"
    let phoneSet = english ? "Phone_mount" : "Support_telephone"
    if let options = sets[phoneSet]?.configurations {
        let mount = english ? "Mount" : "Support"
        let phone = english ? "Phone" : "Telephone"
        guard options[off] != nil, options[mount] != nil else { throw Failure.missingChoice(phoneSet) }
        func models(_ entity: Entity) -> Int {
            let current = entity.components[ModelComponent.self] == nil ? 0 : 1
            return entity.children.reduce(current) { $0 + models($1) }
        }
        let removed = try await Entity(from: catalog, configurations: [phoneSet: off])
        let mounted = try await Entity(from: catalog, configurations: [phoneSet: mount])
        guard models(removed) < models(mounted) else { throw Failure.wrongGeometry(mount) }
        if options[phone] != nil {
            guard models(mounted) < models(original) else { throw Failure.wrongGeometry(phone) }
        }
    }
    guard sets[mirrors]?.configurations[off] != nil else { throw Failure.missingChoice(mirrors) }
    let bare = try await Entity(from: catalog, configurations: [mirrors: off])
    let narrow = bare.visualBounds(relativeTo: nil).extents
    // The ends of the grips now determine width with the mirrors centred or removed.
    guard abs(narrow.z - 0.777) < 0.005, abs(narrow.y - 1.27) < 0.005, size.y > narrow.y + 0.01 else {
        throw Failure.wrongGeometry("Gabarit sans rétroviseurs")
    }
    let steering = english ? "Handlebars" : "Guidon"
    let turns = english ? ["Left", "Straight", "Right"] : ["Gauche", "Centre", "Droite"]
    for turn in turns {
        guard sets[steering]?.configurations[turn] != nil else {
            throw Failure.missingChoice(steering + " / " + turn)
        }
    }
    let turned = try await Entity(from: catalog, configurations: [steering: turns[0]])
    let tilted = turned.visualBounds(relativeTo: nil).extents
    guard tilted.y > size.y + 0.035 else {
        throw Failure.wrongGeometry("Braquage du guidon et des rétroviseurs")
    }
    let stand = english ? "Centre_stand" : "Bequille"
    let folded = english ? "Up" : "Repliee"
    let lowered = english ? "Down" : "Deployee"
    guard sets[stand]?.configurations[folded] != nil, sets[stand]?.configurations[lowered] != nil else {
        throw Failure.missingChoice(stand)
    }
    // RealityKit aligns its combined bounding boxes with the detected plane.
    // A rotated square around a round tyre would lift the real tread off it.
    guard abs(envelope.min.y) < 0.0001 else { throw Failure.wrongGeometry(folded) }
    for turn in turns {
        let parked = try await Entity(from: catalog, configurations: [stand: lowered, steering: turn])
        let bounds = parked.visualBounds(relativeTo: nil)
        guard abs(bounds.min.y) < 0.0001, bounds.max.x > envelope.max.x + 0.17 else {
            throw Failure.wrongGeometry(lowered + " / " + turn)
        }
    }
    let seat = english ? "Under_the_seat" : "Sous_la_selle"
    let raised = english ? "Battery_raised" : "Batterie_soulevee"
    let hinges = (english ? ["Left_door", "Right_door", "Hatch"] : ["Porte_gauche", "Porte_droite", "Trappe"]) + [seat]
    let poses = english ? ["Closed", "Half_open", "Open"] : ["Fermee", "Mi_ouverte", "Ouverte"]
    for name in hinges {
        for pose in poses {
            guard sets[name]?.configurations[pose] != nil else {
                throw Failure.missingChoice(name + " / " + pose)
            }
        }
    }
    guard sets[seat]?.configurations[raised] != nil else { throw Failure.missingChoice(raised) }
    // Compare the actual model contents after composition. Every part
    // of the pack travels 364 mm. The lifted seat and its stays do not.
    func heights(_ entity: Entity) -> [String: Float] {
        var result: [String: Float] = [:]
        func visit(_ part: Entity) {
            if part.components[ModelComponent.self] != nil {
                result[part.name] = part.visualBounds(relativeTo: nil).center.y
            }
            for child in part.children { visit(child) }
        }
        visit(entity)
        return result
    }
    let unlatched = try await Entity(from: catalog, configurations: [seat: poses[2]])
    let removed = try await Entity(from: catalog, configurations: [seat: raised])
    let down = heights(unlatched), up = heights(removed)
    let differences = up.compactMap { name, y in down[name].map { y - $0 } }
    guard unlatched.visualBounds(relativeTo: nil).max.y > envelope.max.y + 0.16,
          differences.count == down.count, differences.count == up.count,
          differences.filter({ abs($0 - 0.364) < 0.0001 }).count >= 5,
          differences.allSatisfy({ abs($0) < 0.0001 || abs($0 - 0.364) < 0.0001 }) else {
        throw Failure.wrongGeometry(raised)
    }
    let open = try await Entity(from: catalog, configurations: english ? [
        "Left_door": "Open", "Right_door": "Open", "Hatch": "Open", "Panels": "Steel"
    ] : [
        "Porte_gauche": "Ouverte", "Porte_droite": "Ouverte", "Trappe": "Ouverte", "Panneaux": "Acier"
    ])
    let midway = try await Entity(from: catalog, configurations: english ? [
        "Left_door": "Half_open", "Right_door": "Half_open", "Hatch": "Half_open",
        "Panels": "Carmine", "Windscreen": "Off", "Grab_handle": "Off", "Lights": "Off", "Mirrors": "Off"
    ] : [
        "Porte_gauche": "Mi_ouverte", "Porte_droite": "Mi_ouverte", "Trappe": "Mi_ouverte",
        "Panneaux": "Carmin", "Pare_brise": "Sans", "Poignee_passager": "Sans", "Feux": "Arret", "Retroviseurs": "Sans"
    ])
    // RealityKit measures transformed bounding boxes. At intermediate angles these
    // are larger than the exact vertex bounds in the studio.
    let wide = open.visualBounds(relativeTo: nil).extents
    let partial = midway.visualBounds(relativeTo: nil).extents
    guard abs(wide.z - 1.66) < 0.02, size.z < partial.z, partial.z < wide.z, partial.y < size.y else {
        throw Failure.wrongGeometry("Ouvertures et retrait du pare-brise")
    }
    print("RealityKit a vérifié \(sets.count) groupes, le vernis, les pneus, les disques, les ombres, les quatre ouvertures, la batterie, le braquage, la béquille, le sol et le retrait des rétroviseurs et du pare-brise.")
}

do {
    guard CommandLine.arguments.count == 2 else { throw Failure.usage }
    try await checkDefaultFile(URL(fileURLWithPath: CommandLine.arguments[1]))
} catch {
    print("Échec du contrôle RealityKit — \(error)")
    exit(1)
}
