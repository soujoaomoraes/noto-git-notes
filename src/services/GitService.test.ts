import { GitService } from './GitService';
import { mockElectronAPI } from '../__mocks__/electronAPI';

describe('GitService', () => {
  let service: GitService;

  beforeEach(async () => {
    jest.clearAllMocks();

    // @ts-ignore
    global.window.electronAPI = mockElectronAPI;

    service = new GitService();

    mockElectronAPI.gitStatus.mockResolvedValue({ success: true, output: '' });
    await service.initialize();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should initialize a repository', async () => {
    mockElectronAPI.gitInit.mockResolvedValue({ success: true });
    const result = await service.initializeRepository();
    expect(result).toBe(true);
  });

  it('should check git status', async () => {
    const mockStatusOutput = ` M src/services/GitService.ts\nA  src/services/GitService.test.ts\n?? new-file.md\n`;
    mockElectronAPI.gitStatus.mockResolvedValue({ success: true, output: mockStatusOutput });
    const status = await service.checkGitStatus();
    expect(status.isRepository).toBe(true);
  });

  it('should commit changes', async () => {
    mockElectronAPI.gitAdd.mockResolvedValue({ success: true });
    mockElectronAPI.gitCommit.mockResolvedValue({ success: true });
    const result = await service.commit('Test commit');
    expect(result).toBe(true);
  });

  it('should push changes', async () => {
    mockElectronAPI.gitPush.mockResolvedValue({ success: true });
    const result = await service.push();
    expect(result).toBe(true);
  });

  it('should sync changes', async () => {
    mockElectronAPI.gitStatus.mockResolvedValue({ success: true, output: ' M file.md' });
    mockElectronAPI.gitAdd.mockResolvedValue({ success: true });
    mockElectronAPI.gitCommit.mockResolvedValue({ success: true });
    mockElectronAPI.gitPush.mockResolvedValue({ success: true });
    const result = await service.sync();
    expect(result).toBe(true);
  });
});
