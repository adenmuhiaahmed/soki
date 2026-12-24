// Runs after "npx cap add android": landscape, full screen, screen stays on, icons.
const fs = require('fs');
const path = require('path');
const main = 'android/app/src/main';

const manifestPath = `${main}/AndroidManifest.xml`;
let manifest = fs.readFileSync(manifestPath, 'utf8');
if (!manifest.includes('android:screenOrientation')) {
  if (!manifest.includes('<activity')) throw new Error('No <activity> in AndroidManifest.xml');
  manifest = manifest.replace('<activity', '<activity\n            android:screenOrientation="sensorLandscape"');
  fs.writeFileSync(manifestPath, manifest);
}

const javaDir = `${main}/java/com/emberoath/arena`;
fs.mkdirSync(javaDir, { recursive: true });
fs.writeFileSync(`${javaDir}/MainActivity.java`, `package com.emberoath.arena;

import android.os.Bundle;
import android.view.WindowManager;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        hideSystemBars();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideSystemBars();
    }

    private void hideSystemBars() {
        WindowInsetsControllerCompat bars =
            WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        bars.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        bars.hide(WindowInsetsCompat.Type.systemBars());
    }
}
`);

const res = `${main}/res`;
for (const dir of fs.readdirSync(res)) {
  for (const file of fs.readdirSync(path.join(res, dir))) {
    const target = path.join(res, dir, file);
    if (file === 'ic_launcher.png' || file === 'ic_launcher_round.png') fs.copyFileSync('assets/icon.png', target);
    if (file === 'ic_launcher_foreground.png') fs.copyFileSync('assets/icon_foreground.png', target);
    if (file === 'splash.png') fs.copyFileSync('assets/splash.png', target);
  }
}
const colour = `${res}/values/ic_launcher_background.xml`;
if (fs.existsSync(colour)) {
  fs.writeFileSync(colour, fs.readFileSync(colour, 'utf8').replace(/#[0-9a-fA-F]{6,8}/, '#0D0A14'));
}
console.log('Android project configured.');
