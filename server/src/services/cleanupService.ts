import fs from 'fs';
import path from 'path';

const ONE_HOUR_MS = 60 * 60 * 1000;

export function startCleanupTask(uploadsDir: string, outputsDir: string) {
  const cleanDirectories = () => {
    const now = Date.now();
    const dirs = [uploadsDir, outputsDir];

    dirs.forEach((dir) => {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
        return;
      }

      fs.readdir(dir, (err, files) => {
        if (err) {
          console.error(`[Cleanup] Error reading directory ${dir}:`, err);
          return;
        }

        files.forEach((file) => {
          const filePath = path.join(dir, file);
          fs.stat(filePath, (statErr, stats) => {
            if (statErr) return;

            // Delete file if created or modified more than 1 hour ago
            if (now - stats.mtimeMs > ONE_HOUR_MS) {
              fs.unlink(filePath, (unlinkErr) => {
                if (unlinkErr) {
                  console.error(`[Cleanup] Failed to delete file ${filePath}:`, unlinkErr);
                } else {
                  console.log(`[Cleanup] Successfully removed expired file: ${file}`);
                }
              });
            }
          });
        });
      });
    });
  };

  // Run immediately on start, then every 15 minutes
  cleanDirectories();
  setInterval(cleanDirectories, 15 * 60 * 1000);
}
