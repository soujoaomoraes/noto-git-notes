export const mockElectronAPI = {
  // File system operations
  readFile: jest.fn(),
  writeFile: jest.fn(),
  readDirectory: jest.fn(),
  createDirectory: jest.fn(),
  deleteItem: jest.fn(),
  renameItem: jest.fn(),

  // Git operations
  gitInit: jest.fn(),
  gitAdd: jest.fn(),
  gitCommit: jest.fn(),
  gitPush: jest.fn(),
  gitStatus: jest.fn(),
  gitRemoteAdd: jest.fn(),

  // Dialog operations
  openDirectory: jest.fn(),
  saveFile: jest.fn(),

  // App info
  getAppVersion: jest.fn().mockResolvedValue('0.1.0'),
  getAppName: jest.fn().mockResolvedValue('Noto-Test'),

  // Platform info
  platform: 'linux',
  isDev: true,
};
