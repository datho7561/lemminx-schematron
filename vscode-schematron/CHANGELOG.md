# Changelog

## [0.3.0](https://github.com/datho7561/lemminx-schematron/milestone/3?closed=1) - 18 December, 2026
- Update LemMinX to 0.40.0
  - LemMinX 0.40.0 has breaking API changes. It shipped as a part of vscode-xml 0.30.0 .
  - As a result, vscode-xml versions 0.30.0 or newer break previously released versions of the Schematron VS Code extension.
  - Furthermore, version 0.3.0 of the Schematron VS Code extension requires vscode-xml 0.30.0 or newer.
- Update SchXslt Java bindings to 4.0.3
- Update Saxon-HE to 13.1
- Set VS Code 1.91.0 or newer as a requirement for the VS Code extension
  - This is the same version that vscode-xml requires
- Switch to trusted publishing for the VS Code extension
- In the release job, publish the `.jar` to the "Releases" tab

## [0.2.0](https://github.com/datho7561/lemminx-schematron/milestone/2?closed=1) - 3 April, 2025

- Require Java 17
- Update SchXslt Java bindings to 4.0 (requires Java 17)
- Associate Schematron files with [the Schematron RelaxNG schema](https://github.com/Schematron/schema/blob/main/schematron.rnc),
  allowing for validation and autocompletion in Schematron schemas
- Validate Schematron files against [the Schematon `.sch` schema](https://github.com/Schematron/schema/blob/main/schematron.sch)
- Show a warning when a referenced Schematron schema doesn't exist
- Place "invalid schema" errors on the `<?xml-model` processing instruction that they are referenced from
- Fix bug where errors for elements with a non-default namespace had the wrong range
- Add smoke tests for the VS Code extension

## [0.1.0](https://github.com/datho7561/lemminx-schematron/milestone/1?closed=1) - 28 February, 2025

- Initial release
