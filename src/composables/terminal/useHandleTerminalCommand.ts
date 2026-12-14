import { type CommandKeyword, commands, type LineTerminal } from '@/types/terminalTypes.ts';
import type { RayDb } from 'ray-db-wrapper';
import { useHandleCdDots } from '@/composables/terminal/commands/useHandleCdDots.ts';
import { useHandleCd } from '@/composables/terminal/commands/useHandleCd.ts';
import { useHandleClear } from '@/composables/terminal/commands/useHandleClear.ts';
import { useHandleHelp } from '@/composables/terminal/commands/useHandleHelp.ts';
import { useHandleExit } from '@/composables/terminal/commands/useHandleExit.ts';
import { useHandleLs } from '@/composables/terminal/commands/useHandleLs.ts';
import { useHandleMkdir } from '@/composables/terminal/commands/useHandleMkdir.ts';
import { useHandleDel } from '@/composables/terminal/commands/useHandleDel.ts';
import { useHandleStart } from '@/composables/terminal/commands/useHandleStart.ts';
import { useHandleClsHistory } from '@/composables/terminal/commands/useHandleClsHistory.ts';
import { type Ref } from 'vue';

type CommandObject = { command: CommandKeyword; value: string };

export async function useHandleTerminalCommand(
  rayDb: RayDb,
  windowId: string,
  command: string,
  currentPath: Ref<string[]>,
  lines: Ref<LineTerminal[]>,
) {
  const commandObject = parseCommandStringToArray(command);
  if (commandObject instanceof Error) {
    return commandObject;
  }

  const error = await handleCommand(rayDb, windowId, commandObject, currentPath, lines);
  if (error) {
    return error;
  }

  return commandObject;
}

export function parseCommandStringToArray(command: string): CommandObject | Error {
  const commandArray = command.trim().replace(/\s+/g, ' ').split(' ');

  if (!commands.includes(commandArray[0] as CommandKeyword)) {
    return new Error(`'${command}' is not a valid command`);
  }

  return {
    command: commandArray[0] as CommandKeyword,
    value: command.replace(commandArray[0], '').trim(),
  };
}

async function handleCommand(
  rayDb: RayDb,
  windowId: string,
  commandObject: CommandObject,
  currentPath: Ref<string[]>,
  lines: Ref<LineTerminal[]>,
) {
  let commandError: Error | null = null;
  switch (commandObject.command) {
    case 'cd':
      commandError = (await useHandleCd(rayDb, commandObject.value, currentPath)) ?? null;
      break;
    case 'cd..':
      useHandleCdDots(currentPath);
      break;
    case 'clear':
      useHandleClear(lines);
      break;
    case 'help':
      useHandleHelp(lines);
      break;
    case 'exit':
      useHandleExit(windowId);
      break;
    case 'ls':
      await useHandleLs(rayDb, currentPath, lines);
      break;
    case 'mkdir':
      commandError = (await useHandleMkdir(rayDb, commandObject.value, currentPath, lines)) ?? null;
      break;
    case 'del':
      commandError = (await useHandleDel(rayDb, commandObject.value, currentPath, lines)) ?? null;
      break;
    case 'start':
      await useHandleStart(rayDb, commandObject.value, currentPath);
      break;
    case 'cls-history':
      useHandleClsHistory();
      break;
  }

  return commandError;
}
