# Average Playtime

A [Millennium](https://steambrew.app/) plugin that shows how long other people have played a game, next to your own playtime on its Steam library page.

- **Average player**: the mean playtime. A few people with thousands of hours can pull it up a lot.
- **Typical player**: the median. Half of players have played more than this, half less.

Numbers come from [SteamSpy](https://steamspy.com/) and are estimates, so they can be rough for less popular games. Games without data show nothing. Results are kept for 24 hours. The only thing sent to SteamSpy is the ID of the game you're viewing.

## Installing

Needs [Millennium](https://steambrew.app/) 3.4 or newer.

1. Download `average-playtime.star` from the [latest release](https://github.com/mihchina27/average-playtime/releases/latest).
2. Put it in the `millennium/plugins` folder inside your Steam folder.
3. Restart Steam, then enable **Average Playtime** in Millennium's plugin settings.

## Building

Needs Node.js.

```
npm install
npm run build
```

This creates `average-playtime.star`, which installs the same way as the release.

## License

[MIT](LICENSE)
