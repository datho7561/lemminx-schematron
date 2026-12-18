# How to perform the release

1. Add a CHANGELOG entry. Make sure it only includes things that the end user cares about.
    - Saxon-HE, SchXslt, and LemMinX version bumps are worth including
    - npm package version bumps, Maven plugin version bumps, and GitHub Action version bumps are not
    - Make sure that the versions of the Maven and npm projects are the expected versions. They should be the same version. Leave the `-SNAPSHOT` suffix for the Maven project; given nothing in the release process interacts with it, it's easiest to keep it as is.
2. Before proceeding, build and manually test the extension. There is no mid-release pause to allow for manual smoke testing.
3. Trigger [this build that has a workflow dispatch](https://github.com/datho7561/lemminx-schematron/actions/workflows/publish-vscode-ext.yaml)
    - It will publish the build to the VS Code Marketplace and OpenVSX. Confirm this.
    - It will publish the `.vsix` and the `.jar` to the Releases tab as a draft. Confirm that those files are there, then add the CHANGELOG entries to the release and publish the release as the latest release
4. Manually bump the versions of the Maven and npm projects to the next minor version
5. Close out the GitHub milestone and create a new one