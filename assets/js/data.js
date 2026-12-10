/* Single source of truth: edit hardware, links and projects here. */
window.LX = {
  user: "LeftelfinX",
  gh: "https://github.com/LeftelfinX",
  email: "leftelfinx@proton.me",
  reddit: "https://www.reddit.com/u/LeftelfinX/",
  nodes: {
    switch: { n: "SWITCH", role: "Gigabit switch", hw: "Gigabit Ethernet switch", cpu: "-", ram: "-", disk: "-", os: "-",
      runs: ["Wires ADRENO, MUXI and LIXIA to the gateway"], motd: "1 Gbps today. Upgrade is on the roadmap." },
    gateway: { n: "JIO-GW", role: "Home gateway / router", hw: "Jio 6811 (custom, OpenWrt)", cpu: "AX6000 Wi-Fi 6", ram: "-", disk: "-", os: "OpenWrt",
      runs: ["1 WAN + 4 LAN Ethernet ports", "Gateway + router for the whole house", "Backhaul source for the mesh"], motd: "Next up: replace me with OPNsense." },
    ap: { n: "JIO-AP", role: "Mesh access point", hw: "Jio 6811 (custom, OpenWrt)", cpu: "AX6000 Wi-Fi 6", ram: "-", disk: "-", os: "OpenWrt",
      runs: ["1 WAN + 4 LAN Ethernet ports", "Multi-AP mesh node", "Serves the laptop and every phone"], motd: "Two Jio routers, one mesh, zero dead rooms." },
    cici: { n: "CICI", role: "Laptop / mobile uplink", hw: "ThinkPad T495", cpu: "Ryzen 7 3700U", ram: "32 GB", disk: "-", gpu: "Vega (iGPU)", os: "Arch Linux",
      runs: ["Arch daily driver on the move", "VS Code + Obsidian"], motd: "Connected over Wi-Fi 6 via the mesh AP." },
    miao: { n: "MIAO", role: "Main phone", hw: "my daily phone", cpu: "-", ram: "-", disk: "-", os: "-",
      runs: ["Wi-Fi 6 on the Jio mesh AP", "Pocket remote for Jellyfin and Open WebUI"], motd: "meow. 🐈" },
    lixia: { n: "LIXIA", role: "Workstation / AI box", hw: "EATX custom build", cpu: "Ryzen 5 5600X", ram: "32 GB DDR4-3200", disk: "2 TB NVMe", gpu: "RX 6750 XT 12 GB + RTX 3090 Turbo 24 GB", os: "Arch Linux + Docker",
      runs: ["AI models: Open WebUI x Ollama in Docker CT", "RTX 3090 with gpu-unlock applied"], motd: "Wired to the gigabit switch. Eats VRAM for breakfast." },
    adreno: { n: "ADRENO", role: "Virtualization server", hw: "EATX server", cpu: "Ryzen 7 3700X", ram: "32 GB DDR4-3200", disk: "1 TB SSD", gpu: "none (headless)", os: "Proxmox VE",
      runs: ["Proxmox host for VMs and containers"], motd: "No GPU anymore. Pure CPU and RAM, quietly hosting." },
    muxi: { n: "MUXI", role: "NAS / media", hw: "ATX server", cpu: "Intel i5 12400F", ram: "16 GB DDR4-3200", disk: "10 TB + 6 TB + 1 TB HDD, 2x 256 GB SATA SSD (LSI 16i HBA)", gpu: "none", os: "TrueNAS",
      runs: ["Jellyfin", "qBittorrent", "HandBrake jobs"], motd: "If it matters, it lives on MUXI." }
  },
  projects: [
    { id: "bashed", name: "BASHED", lang: "Shell", stars: 2, badge: "Release 1.0", url: "https://github.com/LeftelfinX/BASHED",
      desc: "Bash setup script. Installs, themes and manages your .bashrc with theme selection and backups, and lets you restore a previous config in one command. Pure raw customization, no extra software.",
      tags: ["bash", "dotfiles", "themes", "backup"] },
    { id: "docker-library", name: "Docker-Library", lang: "Shell", stars: 1, badge: "40 commits", url: "https://github.com/LeftelfinX/Docker-Library",
      desc: "The compose files behind my homelab: one folder per service plus a setup-docker.sh bootstrap script.",
      tags: ["docker", "self-hosting", "homelab"],
      items: ["OllamaXOpenWebUI-RDNA2", "jellyfin", "qbittorrent", "handbrake", "HandbrakeWebGUI", "Pihole", "Portainer", "PrometheusXGrafana", "WatchTower"] },
    { id: "gpu-unlock", name: "gpu-unlock", lang: "C / kernel module", by: "Zagitta", url: "https://github.com/Zagitta/gpu-unlock", badge: "used on LIXIA",
      desc: "Third-party tool I run on the RTX 3090. Lifts the FP16/BF16/TF32 tensor-core rate cap on GeForce 30-series at boot, before the NVIDIA driver loads. Read its README first, it is a kernel module.",
      tags: ["nvidia", "RTX 3090", "AI", "ollama"], extra: [["Windows port", "https://github.com/impacifist/Windows-GPU-UNLOCK"], ["Compat reports", "https://github.com/Zagitta/gpu-unlock/issues"]] }
  ]
};
