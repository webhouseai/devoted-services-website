import type { ComponentType } from "react"
import {
  BoltIcon,
  PaintBrushIcon,
  RectangleGroupIcon,
  SparklesIcon,
  SunIcon,
  TrashIcon,
  WindowIcon,
  WrenchIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/outline"

const SLUG_TO_ICON: Record<string, ComponentType<{ className?: string }>> = {
  handyman: WrenchScrewdriverIcon,
  electrical: BoltIcon,
  "lawns-gardens": SunIcon,
  plumbing: WrenchIcon,
  "painting-gyprock": PaintBrushIcon,
  "blinds-shutters-fly-screens": RectangleGroupIcon,
  "rubbish-removal": TrashIcon,
  "glass-works": WindowIcon,
  cleaning: SparklesIcon,
}

export function ServiceIcon({
  slug,
  className,
}: {
  slug: string
  className?: string
}) {
  const Icon = SLUG_TO_ICON[slug] ?? WrenchIcon
  return <Icon className={className} aria-hidden />
}
