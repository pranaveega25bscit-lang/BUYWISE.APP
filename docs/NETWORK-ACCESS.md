# LAN / Wi-Fi Access Guide

BUYWISE binds its Express server to `0.0.0.0` (see `server/server.js`), so the same installation can be used from phones, tablets, and other laptops on the same Wi-Fi network.

## 1. Find your PC's LAN IP

When you run `start.bat`, the console prints:
```
BUYWISE server running on http://localhost:5000
Network access: http://10.186.118.210:5000
```
You can also find it manually with `ipconfig` (look for **IPv4 Address** under your Wi-Fi adapter, usually `192.168.x.x` or `10.x.x.x`).

## 2. Open on a phone

Connect the phone to the **same Wi-Fi** and open `http://<PC-LAN-IP>:5000` in Chrome. For a native app experience, install the APK (see `docs/APK-HOSTING.md`) — it uses this same address to talk to the server.

## 3. Windows Firewall

If the phone cannot connect:
1. Open **Windows Defender Firewall → Allow an app through firewall**
2. Allow **Node.js** on **Private** networks, or add an inbound TCP rule for port **5000**
3. Ensure your Wi-Fi network profile is set to **Private**, not Public
4. Disable VPN temporarily if it blocks LAN traffic

## 4. Android APK server URL

The APK is built with the LAN IP detected on the build PC. If your network/IP changes:
- Open **Dashboard → Server Connection (Android / Wi-Fi)**
- Enter `http://<new-LAN-IP>:5000/api` and tap **Save Server URL**
- Or rebuild the APK with `npm run android:build`

## 5. Security note

The LAN is intended for trusted home/campus networks. For public deployment, set a strong `JWT_SECRET`, use HTTPS via a reverse proxy, and configure `CLIENT_ORIGIN` and CORS appropriately.
