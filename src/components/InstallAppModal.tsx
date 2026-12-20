import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  HardDrive,
  Laptop,
  Share,
  Smartphone,
  Upload,
  WifiOff,
  X,
} from 'lucide-react';
import type { DevicePlatform } from '../utils/appMode';
import { BrandLogo } from './BrandLogo';

interface Props {
  open: boolean;
  isAppMode: boolean;
  platform: DevicePlatform;
  canNativeInstall: boolean;
  justInstalled: boolean;
  onNativeInstall: () => Promise<'accepted' | 'dismissed' | 'unavailable'>;
  onExportBackup: () => void;
  onImportBackup: (jsonText: string) => boolean;
  onClose: () => void;
}

export function InstallAppModal({
  open,
  isAppMode,
  platform,
  canNativeInstall,
  justInstalled,
  onNativeInstall,
  onExportBackup,
  onImportBackup,
  onClose,
}: Props) {
  const [tab, setTab] = useState<DevicePlatform>(platform);
  const [importStatus, setImportStatus] = useState<'idle' | 'ok' | 'err'>('idle');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTab(platform);
      setImportStatus('idle');
    }
  }, [open, platform]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportBackup(String(reader.result || ''));
      setImportStatus(ok ? 'ok' : 'err');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-stone-950/55 px-4 py-6 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Lưu Icon App về máy"
        className="animate-modal-pop max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-stone-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#181b21]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-stone-100 p-5 dark:border-white/[0.08]">
          <div className="flex items-center gap-3">
            <BrandLogo className="h-11 w-11 shrink-0 shadow-xs" />
            <div>
              <h2 className="text-base font-bold text-stone-900 dark:text-white">
                {isAppMode ? 'Ứng dụng đã lưu trên máy' : 'Lưu Icon App về máy tính / điện thoại'}
              </h2>
              <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                {isAppMode
                  ? 'Đang chạy ở Chế độ App Cá Nhân · Tự lưu tiến độ trên máy'
                  : 'Mở từ Icon riêng để tự động lưu lộ trình học & học Offline'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-white/[0.08]"
            aria-label="Đóng"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-5">
          {/* Benefits Summary */}
          <div className="grid gap-2.5 rounded-xl border border-stone-200/80 bg-[#faf8f5] p-4 text-xs dark:border-white/[0.08] dark:bg-[#14171c]">
            <div className="flex items-start gap-2.5">
              <HardDrive className="mt-0.5 h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400" />
              <p className="text-stone-700 dark:text-stone-200">
                <strong>Tự động lưu lộ trình trên máy:</strong> Mở từ Icon đã lưu sẽ tự lưu toàn
                bộ 70 bài học, đáp án bài tập, 249 từ Flashcard, ghi chú &amp; bài viết Writing
                (tắt mở lại không bị mất).
              </p>
            </div>
            <div className="flex items-start gap-2.5">
              <WifiOff className="mt-0.5 h-4 w-4 shrink-0 text-[#1e3a5f] dark:text-sky-400" />
              <p className="text-stone-700 dark:text-stone-200">
                <strong>Học được cả khi mất mạng (Offline):</strong> Các bài học đã mở sẽ được lưu
                đệm sẵn trên thiết bị.
              </p>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <p className="text-stone-700 dark:text-stone-200">
                <strong>Không ảnh hưởng link lớp học:</strong> Khi cô giáo hoặc bạn mở bằng link web
                thường, F5 vẫn tự làm mới sạch như cũ.
              </p>
            </div>
          </div>

          {/* Native 1-Click Install CTA when available */}
          {!isAppMode && canNativeInstall && (
            <button
              type="button"
              onClick={async () => {
                const outcome = await onNativeInstall();
                if (outcome === 'accepted') onClose();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1e3a5f] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#162d4b] active:scale-[0.98] dark:bg-teal-600 dark:hover:bg-teal-500"
            >
              <Download className="h-4 w-4" />
              Cài Icon Mindset IELTS về máy ngay (1 chạm)
            </button>
          )}

          {justInstalled && (
            <div className="rounded-xl border border-teal-200 bg-teal-50 p-3.5 text-xs font-medium text-teal-900 dark:border-teal-500/30 dark:bg-teal-950/40 dark:text-teal-200">
              Đã tạo Icon ứng dụng thành công! Hãy mở trực tiếp từ Icon <strong>Mindset IELTS</strong> trên màn hình chính / Desktop để bật chế độ tự động lưu tiến độ nhé.
            </div>
          )}

          {/* Cross-Platform Instructions */}
          {!isAppMode && (
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wider text-stone-500 uppercase dark:text-stone-400">
                Hướng dẫn lưu Icon theo từng thiết bị
              </p>

              <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-stone-200 bg-[#faf8f5] p-1 dark:border-white/10 dark:bg-[#14171c]">
                {[
                  { id: 'desktop' as const, label: 'Máy tính', icon: Laptop },
                  { id: 'android' as const, label: 'Android', icon: Smartphone },
                  { id: 'ios' as const, label: 'iPhone / iPad', icon: Share },
                ].map((item) => {
                  const Icon = item.icon;
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTab(item.id)}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition ${
                        active
                          ? 'bg-white text-stone-900 shadow-2xs dark:bg-white/10 dark:text-white'
                          : 'text-stone-500 hover:text-stone-800 dark:text-stone-400'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl border border-stone-200/80 bg-white p-4 text-sm leading-relaxed text-stone-700 dark:border-white/[0.08] dark:bg-[#14171c] dark:text-stone-200">
                {tab === 'desktop' && (
                  <ol className="list-decimal space-y-2 pl-5">
                    <li>
                      Mở trang web bằng <strong>Google Chrome</strong> hoặc <strong>Microsoft Edge</strong>.
                    </li>
                    <li>
                      Nhìn góc phải thanh địa chỉ URL, bấm biểu tượng <strong>Cài đặt ứng dụng (màn hình có mũi tên ↓)</strong> — hoặc bấm menu <strong>⋮ → Lưu và chia sẻ → Cài đặt trang thành ứng dụng</strong>.
                    </li>
                    <li>
                      Bấm <strong>Cài đặt (Install)</strong>. Icon <strong>Mindset IELTS</strong> sẽ xuất hiện ngoài Desktop / thanh Taskbar. Từ nay mở bằng Icon đó để tự động lưu toàn bộ dữ liệu học!
                    </li>
                  </ol>
                )}

                {tab === 'android' && (
                  <ol className="list-decimal space-y-2 pl-5">
                    <li>
                      Mở trang web bằng <strong>Google Chrome</strong> trên điện thoại Android.
                    </li>
                    <li>
                      Bấm nút menu <strong>⋮</strong> ở góc trên bên phải trình duyệt.
                    </li>
                    <li>
                      Chọn <strong>Thêm vào màn hình chính (Add to Home screen) → Cài đặt (Install)</strong>.
                    </li>
                    <li>
                      Mở ứng dụng từ Icon ngoài màn hình chính để tự lưu tiến độ và học Offline!
                    </li>
                  </ol>
                )}

                {tab === 'ios' && (
                  <ol className="list-decimal space-y-2 pl-5">
                    <li>
                      Mở trang web bằng trình duyệt <strong>Safari</strong> trên iPhone / iPad.
                    </li>
                    <li>
                      Bấm nút <strong>Chia sẻ (biểu tượng ô vuông có mũi tên lên ↑)</strong> ở thanh dưới cùng.
                    </li>
                    <li>
                      Kéo xuống và chọn <strong>Thêm vào MH chính (Add to Home Screen)</strong> → bấm <strong>Thêm (Add)</strong>.
                    </li>
                    <li>
                      Từ giờ bấm trực tiếp vào Icon <strong>Mindset IELTS</strong> ngoài màn hình chính để tự lưu lộ trình học!
                    </li>
                  </ol>
                )}
              </div>
            </div>
          )}

          {/* Backup / Restore JSON — Always available in Installed App Mode (and optionally in modal) */}
          <div className="space-y-2.5 border-t border-stone-100 pt-4 dark:border-white/[0.08]">
            <p className="text-xs font-semibold tracking-wider text-stone-500 uppercase dark:text-stone-400">
              Sao lưu &amp; Đồng bộ giữa các máy (File .json)
            </p>
            <p className="text-xs text-stone-600 dark:text-stone-400">
              Xuất file sao lưu từ điện thoại/máy tính này để nhập sang thiết bị khác hoặc dự phòng an toàn.
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onExportBackup}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-800 transition hover:bg-stone-50 dark:border-white/10 dark:bg-[#14171c] dark:text-stone-100"
              >
                <Download className="h-3.5 w-3.5" />
                Xuất file sao lưu (.json)
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-800 transition hover:bg-stone-50 dark:border-white/10 dark:bg-[#14171c] dark:text-stone-100"
              >
                <Upload className="h-3.5 w-3.5" />
                Nhập file sao lưu
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
            {importStatus === 'ok' && (
              <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                ✓ Đã khôi phục tiến độ học từ file sao lưu thành công!
              </p>
            )}
            {importStatus === 'err' && (
              <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                ✗ File không hợp lệ. Vui lòng chọn đúng file backup `.json` xuất từ Mindset IELTS.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
