# Thattukada game

A first-person 3D dosa cart game for desktop and Android. Main scene and interaction code: `www/index.html`.

## Run on a computer

Requires Node.js 20 or newer.

```sh
npm install
cp node_modules/three/build/three.min.js www/
npx --yes http-server@14.1.1 www
```

Open the local address printed by `http-server`. Run the stand-in-graphics logic checks with `npm test`; these checks do not replace playing the rendered game.

## Android APK

Push to GitHub. The workflow at `.github/workflows/apk.yml` builds a debug APK. Open **Actions → Build APK** and download the `dosa-cart-apk` artifact from a completed run.

For a local build, use Node.js 20, Java 17, and the Android SDK, then run `bash build.sh`. Output: `android/app/build/outputs/apk/debug/app-debug.apk`.

## Controls

| Action | Desktop | Touch |
|---|---|---|
| Walk | WASD | Left circle |
| Look | Drag | Drag |
| Use the highlighted action | E | Large Use button |
| Select a tool | T | Tools button |
| Choose a secondary action | 2, 3, 4 | On-screen buttons |
| Open help | H | Help button |

Select **Egg** and use the main button on the tawa to add an egg to poured batter. Select **Plate** before picking up food. Select the **chutney cup** near the bowls to fill it. Select the **tea glass** near the pot to fill it; filled tea remains in the glass while you switch tools.
