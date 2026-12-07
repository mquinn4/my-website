---
title: Home Wi-Fi IP Conflict & ISP-Locked Router Fix
description: Diagnosed an IP conflict caused by a secondary TV-box network cloning the main Wi-Fi, then bypassed an ISP-locked setting by temporarily disconnecting the gateway from the provider's cloud management to rename the network manually.
date: '2026-12-06'
order: 0
status: published
tools:
  - Network Troubleshooting
  - Router Administration
  - IP Addressing
  - Coaxial / ISP Gateway
---

## Overview

My house runs two Wi-Fi networks: a main network for everyday internet use, and a second network used only by the TV boxes. The TV box network ended up copying the main network's name, which caused an IP conflict between devices on the two networks.

## The problem

- The TV box network cloned the main Wi-Fi, so both networks were broadcasting the same name.
- Devices were getting conflicting IP addresses, which disrupted the connection.
- The ISP had locked the option to change the Wi-Fi name, so it couldn't be fixed from the normal settings page.

## How I fixed it

1. Identified that the duplicated network name was the cause of the IP conflict.
2. Unscrewed the coaxial cable from the gateway to disconnect it from the ISP's cloud servers, which were enforcing the locked setting.
3. With the gateway offline, logged in to its settings and manually changed the Wi-Fi name.
4. Screwed the coaxial cable back in to restore the internet connection, keeping the new network name.

## What I learned

ISP-managed equipment is often controlled remotely from the provider's cloud, which can override or lock local settings. Taking the device offline temporarily gave me local control so I could fix the conflict myself.
