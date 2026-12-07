import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "app.zorly.mobile",
  appName: "Zorly",
  webDir: "www",
  server: {
    url: "https://zorly.dpdns.org",
    cleartext: false,
    allowNavigation: ["zorly.dpdns.org"]
  },
  ios: {
    contentInset: "automatic",
    preferredContentMode: "mobile"
  },
  android: {
    allowMixedContent: false
  }
};

export default config;
