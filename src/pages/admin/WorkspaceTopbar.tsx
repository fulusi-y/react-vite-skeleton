import { Link } from 'react-router'
import { ChevronRight, Menu, Palette } from 'lucide-react'
import { BrandMark } from '@/components/common/BrandMark'
import { Badge } from '@/components/ui/Badge'
import { buttonClassName } from '@/components/ui/Button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/DropdownMenu'
import { NAV_ITEMS, VIEW_LABELS, type ViewId } from './adminData'

interface WorkspaceTopbarProps {
  view: ViewId
  onNavigate: (view: ViewId) => void
  onOpenAppearance: () => void
}

/**
 * 顶栏内容：桌面端面包屑；窄屏品牌 + 真实门户链接 + 导航菜单（含外观入口）。
 * 桌面端的跨页入口在侧栏，因此这里不再重复放「门户页」。
 */
export function WorkspaceTopbar({ view, onNavigate, onOpenAppearance }: WorkspaceTopbarProps) {
  return (
    <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="min-w-0 lg:hidden">
          <BrandMark />
        </div>
        <nav aria-label="面包屑" className="hidden items-center gap-1.5 text-sm lg:flex">
          <span className="text-admin-ink-muted">工作台</span>
          <ChevronRight aria-hidden className="size-3.5 text-admin-ink-muted" />
          <span className="font-medium text-admin-ink">{VIEW_LABELS[view]}</span>
        </nav>
      </div>

      <div className="flex items-center gap-2">
        <Badge tone="neutral" dot className="hidden md:inline-flex">
          本地预览
        </Badge>
        <Link
          to="/"
          viewTransition
          className={buttonClassName({ variant: 'outline', size: 'sm', className: 'shrink-0 lg:hidden' })}
        >
          门户页
        </Link>
        <DropdownMenu className="lg:hidden">
          <DropdownMenuTrigger variant="outline" size="icon" aria-label="打开导航菜单">
            <Menu aria-hidden className="size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuLabel>导航</DropdownMenuLabel>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <DropdownMenuItem
                  key={item.id}
                  icon={<Icon aria-hidden className="size-4" />}
                  aria-current={item.id === view ? 'page' : undefined}
                  onSelect={() => onNavigate(item.id)}
                >
                  {item.label}
                </DropdownMenuItem>
              )
            })}
            <DropdownMenuSeparator />
            <DropdownMenuItem
              icon={<Palette aria-hidden className="size-4" />}
              onSelect={onOpenAppearance}
            >
              外观设置
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
