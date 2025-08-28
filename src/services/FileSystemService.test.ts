import { FileSystemService } from './FileSystemService';
import { mockElectronAPI } from '../__mocks__/electronAPI';

describe('FileSystemService', () => {
  let service: FileSystemService;

  beforeEach(async () => {
    jest.clearAllMocks();

    // @ts-ignore
    global.window.electronAPI = mockElectronAPI;

    service = new FileSystemService();

    mockElectronAPI.readDirectory.mockResolvedValue({ success: true, files: [] });
    await service.initialize();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should list files', async () => {
    const mockFiles = [{ name: 'test.md', isDirectory: false, path: '/path/to/test.md', stats: {} as any }];
    mockElectronAPI.readDirectory.mockResolvedValue({ success: true, files: mockFiles });
    const files = await service.listFiles();
    expect(files).toEqual(mockFiles);
  });

  it('should read a file', async () => {
    mockElectronAPI.readFile.mockResolvedValue({ success: true, content: '# Hello' });
    const content = await service.readFile('file.md');
    expect(content).toBe('# Hello');
  });

  it('should write a file', async () => {
    mockElectronAPI.writeFile.mockResolvedValue({ success: true });
    const success = await service.writeFile('file.md', 'content');
    expect(success).toBe(true);
  });

  it('should create a file', async () => {
    mockElectronAPI.writeFile.mockResolvedValue({ success: true });
    const path = await service.createFile('new-file.md');
    expect(path).toContain('new-file.md');
  });

  it('should create a directory', async () => {
    mockElectronAPI.createDirectory.mockResolvedValue({ success: true });
    const path = await service.createDirectory('new-folder');
    expect(path).toContain('new-folder');
  });
});
