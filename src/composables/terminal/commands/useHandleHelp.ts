import type { Ref } from 'vue';
import type { LineTerminal } from '@/types/terminalTypes.ts';

const helpArray = [
  'cd          : change directory',
  'cd..        : move up one directory level',
  'clear         : clear the terminal screen',
  'cls-history : clear the command history',
  'help        : list all available commands',
  'exit        : close the terminal',
  'ls         : list the contents of the current directory',
  'mkdir       : create a new directory',
  'del         : delete a file or directory',
  'start       : open a file, directory or application',
  '',
  'Tip: ctrl + scroll or pinch to zoom to adjust font size',
];

export function useHandleHelp(lines: Ref<LineTerminal[]>) {
  lines.value.push({ line: helpArray.join('\n'), isPlain: true });
}
