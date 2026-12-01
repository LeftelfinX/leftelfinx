<div align="center">

# HI! I'm LeftelfinX! 👋🏼

**Arch Linux · Proxmox · TrueNAS · Docker · OpenWrt · local AI** 🐈

[![Website](https://img.shields.io/badge/live%20site-homelab%20terminal-f6ff4a?style=for-the-badge&logo=githubpages&logoColor=black)](https://leftelfinx.github.io/LeftelfinX/)
[![BASHED](https://img.shields.io/github/v/release/LeftelfinX/BASHED?style=for-the-badge&label=BASHED&color=b79cff)](https://github.com/LeftelfinX/BASHED)
[![Docker-Library](https://img.shields.io/github/stars/LeftelfinX/Docker-Library?style=for-the-badge&label=Docker-Library&color=ff4fb8)](https://github.com/LeftelfinX/Docker-Library)

</div>

## 🚀 About Me

I'm **LeftelfinX**, a passionate computer enthusiast and self-hosting geek from Taiwan. I love tinkering with Linux, exploring server setups, and working on open-source projects. I have been using Arch Linux as my daily driver for almost **2 years**, and I enjoy experimenting with different tech stacks (😅 **I just waste my whole day doing something on my PC!!**).

My homelab is built from old gaming PC parts: **Proxmox** for virtualization, **TrueNAS** for storage and media, **Docker** for everything else, and a **Wi-Fi 6 OpenWrt mesh** on custom Jio routers. I also run **local AI models** (Ollama + Open WebUI) on an RTX 3090.

> 🌐 **Want to see it move?** The [live site](https://leftelfinx.github.io/LeftelfinX/) has an animated map of this network and a terminal you can `ssh` around in.

---

## 🛠️ Skills & Technologies

- **Operating Systems:** Arch Linux, Ubuntu Server, Proxmox VE, TrueNAS, OpenWrt
- **Self-Hosting & Virtualization:** Proxmox, TrueNAS, Docker, Portainer, Pi-hole, Jellyfin, Prometheus + Grafana
- **AI at home:** Ollama + Open WebUI (Docker CT), RTX 3090 with gpu-unlock
- **Programming & Scripting:** Bash, Python, C, Java
- **Development Tools:** VS Code, Obsidian
- **Other Interests:** 3D printing, Raspberry Pi projects, custom hardware, networking, audiophile gear 🎧

---

## 🔥 Projects

### [BASHED](https://github.com/LeftelfinX/BASHED) ![release](https://img.shields.io/github/v/release/LeftelfinX/BASHED) ![stars](https://img.shields.io/github/stars/LeftelfinX/BASHED?style=social)
A Bash setup script that installs, themes and manages your `.bashrc`, with theme selection, backups and one-command restore of a previous config. Pure raw customization, no extra software. Currently at **Release 1.0**.

### [Docker-Library](https://github.com/LeftelfinX/Docker-Library) ![stars](https://img.shields.io/github/stars/LeftelfinX/Docker-Library?style=social)
The compose files behind my homelab, one folder per service, plus a `setup-docker.sh` bootstrap:

| Service | Folder | Runs on |
|---|---|---|
| Ollama × Open WebUI (RDNA2) | [`OllamaXOpenWebUI-RDNA2`](https://github.com/LeftelfinX/Docker-Library/tree/main/OllamaXOpenWebUI-RDNA2) | LIXIA |
| Jellyfin | [`jellyfin`](https://github.com/LeftelfinX/Docker-Library/tree/main/jellyfin) | MUXI |
| qBittorrent | [`qbittorrent`](https://github.com/LeftelfinX/Docker-Library/tree/main/qbittorrent) | MUXI |
| HandBrake (+ Web GUI) | [`handbrake`](https://github.com/LeftelfinX/Docker-Library/tree/main/handbrake) · [`HandbrakeWebGUI`](https://github.com/LeftelfinX/Docker-Library/tree/main/HandbrakeWebGUI) | MUXI |
| Pi-hole | [`Pihole`](https://github.com/LeftelfinX/Docker-Library/tree/main/Pihole) | homelab |
| Portainer | [`Portainer`](https://github.com/LeftelfinX/Docker-Library/tree/main/Portainer) | homelab |
| Prometheus × Grafana | [`PrometheusXGrafana`](https://github.com/LeftelfinX/Docker-Library/tree/main/PrometheusXGrafana) | homelab |
| Watchtower | [`WatchTower`](https://github.com/LeftelfinX/Docker-Library/tree/main/WatchTower) | homelab |

### ⚡ GPU unlock on my RTX 3090
LIXIA's RTX 3090 Turbo runs **[Zagitta/gpu-unlock](https://github.com/Zagitta/gpu-unlock)** (third-party, not mine), a Linux kernel module that lifts the FP16/BF16/TF32 tensor-core rate cap on GeForce 30-series cards at boot, before the NVIDIA driver loads. Great for Ollama.

```sh
git clone https://github.com/Zagitta/gpu-unlock
cd gpu-unlock && make install
# then add to the kernel command line:
gpu_unlock.targets=all
```
Links: [compatibility reports & benchmarks](https://github.com/Zagitta/gpu-unlock/issues) · [Windows port](https://github.com/impacifist/Windows-GPU-UNLOCK). ⚠️ It's a kernel-level tool, so read its README first and use it at your own risk.

---

## 🖥️ My Setup

| Name | Role | Hardware | OS / Runs |
|---|---|---|---|
| **CICI** | Laptop | ThinkPad T495 · Ryzen 7 3700U · 32 GB | Arch Linux, VS Code, Obsidian |
| **LIXIA** | Workstation + AI | Ryzen 5 5600X · 32 GB DDR4-3200 · RX 6750 XT 12 GB + RTX 3090 Turbo 24 GB · 2 TB NVMe | Arch Linux · **Open WebUI × Ollama** in Docker CT |
| **ADRENO** | Virtualization server | Ryzen 7 3700X · 32 GB DDR4-3200 · 1 TB SSD · no GPU | **Proxmox VE** |
| **MUXI** | NAS / media | i5 12400F · 16 GB DDR4-3200 · LSI 16i HBA · 10 TB + 6 TB + 1 TB HDD · 2× 256 GB SATA SSD | **TrueNAS** · Jellyfin · qBittorrent · HandBrake jobs |
| **MIAO** 🐈 | Main phone | my daily phone | Wi-Fi 6 on the mesh AP |
| **Jio 6811 ×2** | Gateway + mesh AP | Custom OpenWrt · AX6000 Wi-Fi 6 | One is the home gateway/router, one is a mesh access point |

### 🌐 Network

```mermaid
graph TD
  classDef pink fill:#2a0f33,stroke:#ff4fb8,color:#ff9fdc
  classDef lav fill:#1c1233,stroke:#b79cff,color:#e6d9ff
  classDef yel fill:#2b2d08,stroke:#f6ff4a,color:#f6ff4a
  NET((Internet)) --> GW["Jio 6811 · Gateway<br/>OpenWrt AX6000"]
  GW ==>|gigabit| SW["Gigabit switch<br/>(upgrade planned)"]
  SW ==> ADRENO["ADRENO<br/>Proxmox"]
  SW ==> MUXI["MUXI<br/>TrueNAS"]
  SW ==> LIXIA["LIXIA<br/>Workstation + AI"]
  GW -. "wireless mesh backhaul" .-> AP["Jio 6811 · Mesh AP<br/>OpenWrt AX6000"]
  AP -. "Wi-Fi 6" .-> CICI["CICI<br/>Laptop"]
  AP -. "Wi-Fi 6" .-> MIAO["MIAO 🐈<br/>main phone"]
  AP -. "Wi-Fi 6" .-> PH["Other phones · tablets"]
  GW -.-> OPN["OPNsense<br/>(planned)"]
  class GW,AP,OPN pink
  class SW,ADRENO,MUXI,LIXIA,CICI lav
  class MIAO,PH yel
```

All three PCs hang off a **gigabit switch** (upgrade planned), and the **Jio 6811 OpenWrt AX6000** routers form a multi-AP mesh for the whole house. **Next up:** an **OPNsense** gateway.

---

## 📫 Connect With Me

- GitHub: [LeftelfinX](https://github.com/LeftelfinX)
- Email: [leftelfinx@proton.me](mailto:leftelfinx@proton.me)
- Reddit: [LeftelfinX](https://www.reddit.com/u/LeftelfinX/)
- Website: [leftelfinx.github.io/LeftelfinX](https://leftelfinx.github.io/LeftelfinX/)
