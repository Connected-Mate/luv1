// Closed standard LUV1 with or without the phone kit (French or English).
// Run with swift tests/realitykit.swift /path/to/ANY-LUV1.usdz
import Foundation
import RealityKit

enum Failure: Error {
    case usage
    case missingChoice(String)
    case wrongGeometry(String)
}

@MainActor
func checkDefaultFile(_ url: URL) async throws {
    // Bootstrap the RealityKit engine on the main actor before loading its catalog.
    let original = try await Entity(contentsOf: url)
    let size = original.visualBounds(relativeTo: nil).extents
    guard abs(size.x - 2.14) < 0.01, abs(size.y - 1.294) < 0.01, abs(size.z - 0.836) < 0.01 else {
        throw Failure.wrongGeometry("Dimensions initiales de la version standard")
    }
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
    guard abs(narrow.z - 0.764) < 0.012, abs(narrow.y - 1.27) < 0.01 else {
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
    let hinges = english ? ["Left_door", "Right_door", "Hatch"] : ["Porte_gauche", "Porte_droite", "Trappe"]
    let poses = english ? ["Closed", "Half_open", "Open"] : ["Fermee", "Mi_ouverte", "Ouverte"]
    for name in hinges {
        for pose in poses {
            guard sets[name]?.configurations[pose] != nil else {
                throw Failure.missingChoice(name + " / " + pose)
            }
        }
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
    print("RealityKit a vérifié \(sets.count) groupes, les trois ouvertures, le braquage et le retrait des rétroviseurs et du pare-brise.")
}

do {
    guard CommandLine.arguments.count == 2 else { throw Failure.usage }
    try await checkDefaultFile(URL(fileURLWithPath: CommandLine.arguments[1]))
} catch {
    print("Échec du contrôle RealityKit — \(error)")
    exit(1)
}
