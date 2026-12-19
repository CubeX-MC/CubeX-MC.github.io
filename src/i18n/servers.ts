import { servers } from '../data/servers';

// Translate display strings only. Connection and gameplay metadata stay shared.
const english: Record<string, string | undefined> = {
  "由玩家共同维护，为高版本纯净养老生存玩家打造的宁静港湾。以\"玩家自治、社区驱动\"为核心理念，鼓励玩家建立社区化的聚集地，积极参与服务器的设计与政策制定。服务器已和平交接 6 轮服主，并允许有能力的玩家通过考核成为服主。珍视每位玩家的足迹，已公开一周目存档，保障回归或怀旧的权利。紧跟 Minecraft 更新步伐，支持 Java 版 1.13–1.21.8。": "A quiet home for vanilla survival on modern Minecraft, maintained by its players. Players govern the community, build settlements, and help shape server design and policy. Ownership has changed hands peacefully six times, and qualified players can apply to take over. The Season One world is publicly available so players can revisit their builds. Supports Java Edition 1.13–1.21.8.",
  "由退休 CubeX 服主 Adlamb 开设的 RPG 服务器，在 CubeX 的社区基础上探索角色扮演和冒险玩法。目前正在内测开发中。": "An RPG server founded by former CubeX owner Adlamb, exploring roleplay and adventure with the CubeX community. Currently in closed beta.",
  "原 CubeX 玩家 addxiaoyi 独立开设的群组服务器，提供多样化的游戏模式，延续了 CubeX 社区的开服精神。": "An independent server network founded by former CubeX player addxiaoyi. It offers several game modes and carries on the CubeX tradition of player-run servers.",
  "面向生电（技术向生存）玩法的服务器，同时开放 Java 版与基岩版入口。主服之外另设一个与主服同种子的测试服，方便在正式建造前验证机器与红石设计；两个服务器都提供网页地图。主服上 Java 与基岩版的同 ID 账号数据互通，测试服是否互通请留意后续公告。": "A technical survival server with Java and Bedrock access. A separate test server uses the same seed so players can try out machines and redstone designs before building on the main server. Both have web maps. Matching Java and Bedrock account IDs share progress on the main server; check future announcements for test-server compatibility.",
  "筑梦为家 · 温情养老": "Build a home · Relaxed survival",
  "官网": "Website",
  "服务器文档": "Server documentation",
  "工单系统": "Support tickets",
  "QQ 群": "QQ group",
  "CubeX Lite 存档合并": "CubeX Lite world merge",
  "生存": "Survival",
  "养老": "Relaxed play",
  "原版": "Vanilla",
  "玩家自治": "Player governance",
  "社区驱动": "Community-driven",
  "无，股东+维护共同管理": "No sole operator; jointly run by shareholders and maintainers",
  "RPG 服务器": "RPG server",
  "内测群": "Closed beta group",
  "冒险": "Adventure",
  "开发中": "In development",
  "群组服": "Server network",
  "群组": "Network",
  "多模式": "Multiple modes",
  "清屿服": "QIsland",
  "生电服务器 · QIsland": "Technical survival · QIsland",
  "封禁系统": "Ban records",
  "主服网页地图": "Main server map",
  "测试服网页地图": "Test server map",
  "生电": "Technical survival",
  "红石科技": "Redstone engineering",
  "技术向生存": "Technical survival",
  "JE/BE 数据互通": "Shared Java/Bedrock progress",
  "主服 + 测试服": "Main + test servers",
  "生电服": "Technical survival",
  "主服": "Main",
  "测试服": "Test"
};

export function localizedServers(locale: string | undefined) {
  if (locale !== 'en') return servers;
  const t = (label: string) => english[label] ?? label;
  return servers.map((server) => ({
    ...server,
    name: t(server.name),
    subtitle: t(server.subtitle),
    description: t(server.description),
    tags: server.tags.map(t),
    operators: server.operators?.map(t),
    contacts: server.contacts?.map((contact) => ({ ...contact, label: t(contact.label) })),
    notes: server.notes?.map(t),
    links: server.links?.map((link) => ({ ...link, label: t(link.label) })),
    instances: server.instances?.map((instance) => ({
      ...instance,
      name: t(instance.name),
      addresses: instance.addresses.map((address) => ({
        ...address,
        label: address.label ? t(address.label) : undefined,
      })),
    })),
  }));
}
