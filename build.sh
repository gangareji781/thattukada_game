set -e
npm install
cp node_modules/three/build/three.min.js www/
[ -d android ] || npx cap add android
npx cap sync android
cd android && chmod +x gradlew && ./gradlew assembleDebug
