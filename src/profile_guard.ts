export interface ModEntry {
  owner: string;
  name: string;
  version: string;
  enabled: boolean;
}

const profile: ModEntry[] = [
  { owner: "BepInEx", name: "BepInExPack", version: "5.4.2100", enabled: true },
  { owner: "denikson", name: "BepInExPack_Valheim", version: "5.4.2202", enabled: true },
];

const active = profile.filter((m) => m.enabled).length;
console.log(`r2modman | isolated_profile=Default | active_mods=${active} | mirror=ccdn`);
