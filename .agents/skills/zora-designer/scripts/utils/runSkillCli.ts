import { pathToFileURL } from 'node:url';

/*** Execute a portable skill command only when its owning script is invoked directly. */
export function runSkillCli(moduleUrl: string, main: () => Promise<void>): void {
  if (moduleUrl === pathToFileURL(process.argv[1] ?? '').href) {
    main().catch((error: unknown) => {
      console.error(error instanceof Error ? error.message : String(error));
      process.exitCode = 1;
    });
  }
}
