import { defineConfig } from "wxt";
import react from "@wxt-dev/module-react";
export default defineConfig({ modules:[react()], manifest:{ name:"NeoFlo Trace", description:"Consent-first exception workflow capture", minimum_chrome_version:"116", permissions:["activeTab","scripting","storage","offscreen","alarms"], optional_host_permissions:["https://*/*","http://localhost/*"], incognito:"not_allowed", action:{ default_title:"NeoFlo Trace — capture off" }, content_security_policy:{ extension_pages:"script-src 'self'; object-src 'none'" } } });
