import { Apple, MonitorDown } from 'lucide-react';
import { downloadLinks, downloadNotes } from '../data/content';
import MagneticButton from './MagneticButton';

type DownloadChoicesProps = {
  align?: 'left' | 'center';
};

export default function DownloadChoices({ align = 'left' }: DownloadChoicesProps) {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <div className={`grid gap-4 sm:grid-cols-2 ${align === 'center' ? 'mx-auto max-w-4xl' : 'max-w-4xl'}`}>
      <div className={`flex flex-col ${alignment}`}>
        <MagneticButton href={downloadLinks.windows} icon={MonitorDown}>
          Download for Windows
        </MagneticButton>
        <p className="mt-2 max-w-sm text-xs leading-5 text-white/52 sm:text-sm sm:leading-6">{downloadNotes.windows}</p>
      </div>

      <div className={`flex flex-col ${alignment}`}>
        <MagneticButton href={downloadLinks.macos} icon={Apple} variant="secondary">
          Download macOS Developer Preview
        </MagneticButton>
        <p className="mt-2 max-w-sm text-xs leading-5 text-white/52 sm:text-sm sm:leading-6">{downloadNotes.macos}</p>
      </div>
    </div>
  );
}
