---
title: "Setup"
description: "The hardware and software I use day to day, plus what runs the homelab."
---

The gear I use and what runs the homelab.

{{< spec "Laptop" >}}
| | |
|---|---|
| Model | 15-inch MacBook Air, Silver |
| Chip | Apple M5 |
| Memory | 16GB |
| Storage | 512GB SSD |
| Config | [nix-config](https://github.com/alexraskin/nix-config) |
{{< /spec >}}

{{< spec "Gaming PC" >}}
| | |
|---|---|
| CPU | AMD Ryzen 7 7800X3D |
| Cooler | Corsair iCUE LINK H150i LCD |
| Motherboard | ASUS ROG Strix X870-F |
| Memory | Corsair Vengeance 64GB (2 × 32GB) DDR5 |
| GPU | ASUS TUF Gaming OC GeForce RTX 4080 Super 16GB |
| Storage | WD Black SN770 2TB NVMe |
| PSU | Corsair RM850x Shift 850W |
| Case | Corsair iCUE LINK 3500X |
{{< /spec >}}

{{< spec "Desk & peripherals" >}}
| | |
|---|---|
| Monitor | Dell S2716DG |
| Keyboard | Logitech G Pro X TKL Wireless |
| Mouse | Logitech G303 Wireless |
| Headphones | Apple EarPods (wired) |
{{< /spec >}}

{{< spec "Homelab server" >}}
| | |
|---|---|
| Model | Intel NUC 11 Pro |
| CPU | Intel Core i5-1135G7 (4 cores, 8 threads) |
| Memory | 32GB DDR4-3200 (2 × 16GB Crucial) |
| Storage | 1TB NVMe |
| Hypervisor | Proxmox VE 9.3 |
| Workloads | 9-node [Talos](https://www.talos.dev) Kubernetes cluster ([write-up](/posts/homelab/)) |
{{< /spec >}}

{{< spec "Dev server" >}}
| | |
|---|---|
| Model | Intel NUC 13 Pro |
| CPU | Intel Core i7-1360P (12 cores, 16 threads) |
| Memory | 32GB |
| Storage | 2TB NVMe + Samsung 860 EVO 500GB SATA SSD |
| OS | NixOS |
{{< /spec >}}

{{< spec "NAS" >}}
| | |
|---|---|
| Model | Synology DiskStation DS1522+ |
| Drives | 4 × Seagate IronWolf 12TB |
{{< /spec >}}

{{< spec "Network gear" >}}
| | |
|---|---|
| Modem | UniFi Cable Modem |
| Router / firewall | UniFi Dream Machine Special Edition |
| Switch | UniFi USW Ultra 60W |
| Access points | 2 × UniFi U7 Pro |
| Remote access | Tailscale |
{{< /spec >}}

{{< spec "Software" >}}
| | |
|---|---|
| Editor | [VS Code](https://code.visualstudio.com) |
| Terminal | [Rex](https://www.superlogical.com/rex) by Superlogical |
| Shell | zsh |
| Dotfiles | [nix-config](https://github.com/alexraskin/nix-config) |
{{< /spec >}}
