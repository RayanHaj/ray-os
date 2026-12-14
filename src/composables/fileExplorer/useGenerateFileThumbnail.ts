import { type FileSystemItem, isImageType, type Item } from '@/types/itemTypes.ts';
import type { RayDb } from 'ray-db-wrapper';
import type { Ref } from 'vue';

export async function useGenerateFileThumbnail(rayDb: RayDb, fileSystemItem: FileSystemItem, thumbnailURL: Ref<string | null>) {
  try {
    if (!fileSystemItem.file) return;

    const isImage = isImageType(fileSystemItem.file.type);
    if (!isImage) return;

    const fileItem = await rayDb.findOne<Item>('files', 'id', fileSystemItem.file.id);
    if (fileItem.content.type !== 'file') return;

    // const compressedThumbnail = await useGenerateImageThumbnail(fileItem.content.rawFile);
    thumbnailURL.value = URL.createObjectURL(fileItem.content.rawFile);
  } catch (e) {
    console.error('could not find fileItem in RayDB for thumbnail creation');
    thumbnailURL.value = null;
  }
}
