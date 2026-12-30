// Shared by the homepage, About page and SoftwareApplication metadata.
// Keys match feature<Key>Title and feature<Key>Desc in the locale files.
export default {
  Access: [
    { key: 'Protocols' },
    { key: 'Remote', blog: 'electerm-remote' },
    { key: 'SecureAuth', blog: 'ssh-features-guide' },
    { key: 'SmartCard', blog: 'pkcs11-smart-card' },
    { key: 'Tunnels', blog: 'connection-hopping' },
    { key: 'Proxy' }
  ],
  Terminal: [
    { key: 'MultiTabTerminal', blog: 'batch-and-mirror-input' },
    { key: 'RemoteFileEditing', blog: 'terminal-sftp-split-view' },
    { key: 'FileTransfers', url: 'https://github.com/trzsz/trzsz' },
    { key: 'GlobalHotkey' },
    { key: 'ThemesCustomization', blog: 'theme-editor' },
    { key: 'Platforms', url: 'https://github.com/electerm/electerm-locales', label: 'footerTranslations' }
  ],
  Automation: [
    { key: 'AiAssistant', blog: 'ai-features-guide' },
    { key: 'Commands', blog: 'terminal-triggers' },
    { key: 'Mcp', url: 'https://github.com/electerm/electerm/wiki/MCP-Widget-Usage-Guide' },
    { key: 'CloudSync', blog: 'data-sync' },
    { key: 'DeepLinks', url: 'https://github.com/electerm/electerm/wiki/Deep-link-support' },
    { key: 'Cli', url: 'https://github.com/electerm/electerm/wiki/Command-line-usage' }
  ]
}
