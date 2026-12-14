import type { LineTerminal } from '@/types/terminalTypes.ts';
import type { Ref } from 'vue';
import { useFileSystemLookup } from '@/composables/fileSystem/useIndexedDbHelper.ts';
import type { RayDb } from 'ray-db-wrapper';

export async function useHandleTabCompletion(
  rayDb: RayDb,
  currentLine: LineTerminal,
  currentPath: Ref<string[]>,
) {
  const value = await useFileSystemLookup(rayDb, currentPath.value.join('/'));
  if (value instanceof Error || !value?.children) return;

  const currentDirFIleNames = value.children.map((child) => {
    if (child.directory) {
      return child.directory.name;
    } else if (child.file) {
      return child.file.name;
    }

    return null;
  }).filter((child) => child !== null);

  // let isMatching = true;
  // for (const fileName of currentDirFIleNames) {
  //   for (let i = 0; i < fileName.length; i++) {
  //     const trimmedFileName = fileName.trim();
  //     const trimmedCurrentLine = currentLine.line.trim();
  //
  //     if (trimmedCurrentLine) {
  //
  //     }
  //   }
  // }

  console.log(currentDirFIleNames);
  console.log('CLICKED TAB');
}
