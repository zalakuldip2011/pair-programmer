"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  parseWorkspacePreferences,
  serializeWorkspacePreferences,
  WORKSPACE_PREFERENCES_KEY,
  type WorkspaceTheme,
} from "@/lib/workspacePreferences"

export function ModeToggle({
  onThemeChange,
}: {
  onThemeChange?: (theme: WorkspaceTheme) => void
}) {
  const { setTheme, theme } = useTheme()

  function chooseTheme(nextTheme: WorkspaceTheme) {
    setTheme(nextTheme)
    onThemeChange?.(nextTheme)
    try {
      const current = parseWorkspacePreferences(
        window.localStorage.getItem(WORKSPACE_PREFERENCES_KEY)
      )
      window.localStorage.setItem(
        WORKSPACE_PREFERENCES_KEY,
        serializeWorkspacePreferences({ ...current, theme: nextTheme })
      )
    } catch (error) {
      console.error("Could not save theme preference:", error)
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Choose color theme">
          <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
          <span className="sr-only">Choose color theme: {theme ?? "dark"}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => chooseTheme("light")}>
          Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => chooseTheme("dark")}>
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => chooseTheme("midnight")}>
          Midnight
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => chooseTheme("oled")}>
          OLED
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => chooseTheme("system")}>
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
