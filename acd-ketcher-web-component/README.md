## Prerequisites

- Docker
- Node.js 24.20.0 (when building outside the dev container)
- Visual Studio Code + [Dev Containers extensions](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers)

## Development

All new feature and bug-fixes should came with tests.
Tests are run inside a Docker container with Google Chrome.
You can use ready-to-go dev-container.
To do so open **VS Code**, install [Dev Containers extensions](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers)
extension, press **Ctrl + Shift + P** and type **Dev Containers: Reopen in Container**
After starting the container you need to install packages.

On windows host it is recommended to keep separate packages inside host-machine and container. [git worktree](https://git-scm.com/docs/git-worktree) might help with that.

### Ketcher

If you make some changes in ketcher package you will have to rebuild this one and reinstall packages in `acd-ketcher-web-component` directory.

## Build

From the repository root, install dependencies, build Ketcher, and then install
and build the web components:

```sh
npm ci
npm run build:packages
npm ci --prefix acd-ketcher-web-component
npm run build --prefix acd-ketcher-web-component
```

The ACD install packages the local Ketcher packages from `./packages`. Rebuild
them and repeat the ACD install after changing those packages.

## Tests

To run tests execute the following command from acd-ketcher-web-component directory:

```sh
npm run test
```

or in watch mode:

```sh
npm run test:watch
```

### Testing server

During development it might be helpful to save some svg or html files from running tests to the filesystem. For example you may save result of comparison svg images to file to see the difference.
Because tests run in browser inside the container it is not possible directly. To bypass these limitations are simple testing server was written.
To start start server execute the following command in `testing-server` directory:

```sh
npm install
npm run start
```

Now you can perform http request to save files into the `files` directory next to testing-server:

```
POST http://localhost:6789/saveToFile
```

[See examples in the code (`saveToFile`)](src/tests/utils.ts#saveToFile) (`saveToFile`)

### Indigo-ketcher changes

The local `indigo-ketcher` package is based on Indigo tag `indigo-1.49.0`,
with a patch for charged-radical rendering. Build it with Emscripten 5.0.7,
CMake and Ninja. From an Indigo checkout, apply `indigo-ketcher.patch` and run:

```sh
emcmake cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release -DCMAKE_POLICY_VERSION_MINIMUM=3.5
cmake --build build --parallel 4 --target indigo-ketcher indigo-ketcher-separate indigo-ketcher-norender indigo-ketcher-separate-norender
cp api/wasm/indigo-ketcher/package.json build/bin/
npm pkg set version=1.49.0-acd.1 --prefix build/bin
(cd build/bin && cmake -P ../../api/wasm/indigo-ketcher/patch.cmake)
```

Copy the four generated JavaScript files, the two versioned WASM files and
`package.json` from `build/bin` to `packages/indigo-ketcher-local`, then
regenerate the npm lockfiles and rebuild Ketcher and the web component. The
Indigo source already configures its WASM builds for web and workers.
