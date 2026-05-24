// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "DARE",
    platforms: [.iOS(.v17)],
    targets: [
        .target(
            name: "DARE",
            path: "Sources/DARE",
            resources: [
                .process("Resources")
            ]
        )
    ]
)
