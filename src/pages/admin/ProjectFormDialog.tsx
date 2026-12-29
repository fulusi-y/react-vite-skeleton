import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Pencil, Plus } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import type { Project, ProjectFormValues, ProjectStatus } from './adminData'

interface ProjectFormDialogProps {
  /** 受控开关：关闭后 Dialog 保持挂载跑完退场过渡，再卸载 */
  open: boolean
  mode: 'create' | 'edit'
  initial: Project | null
  onClose: () => void
  onSubmit: (values: ProjectFormValues) => void
}

/**
 * 新建 / 编辑项目表单。常驻挂载、按 open 打开：打开瞬间用传入的初始值重置字段，
 * 关闭时保留最后一次内容直到 Dialog 退场结束；Dialog 负责焦点归还。
 */
export function ProjectFormDialog({
  open,
  mode,
  initial,
  onClose,
  onSubmit,
}: ProjectFormDialogProps) {
  const [name, setName] = useState(initial?.name ?? '')
  const [status, setStatus] = useState<ProjectStatus>(initial?.status ?? 'active')
  const [progress, setProgress] = useState(String(initial?.progress ?? 0))
  const [summary, setSummary] = useState(initial?.summary ?? '')
  const [nameError, setNameError] = useState<string | null>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const formId = 'project-editor-form'

  // 关闭时父组件会把 mode / initial 置空，保留最后一次打开时的内容，避免退场过程中标题闪成「新建项目」
  const lastShownRef = useRef({ mode, initial })
  if (open) lastShownRef.current = { mode, initial }
  const shown = open ? { mode, initial } : lastShownRef.current
  const isEdit = shown.mode === 'edit'

  const wasOpenRef = useRef(false)
  useEffect(() => {
    if (open && !wasOpenRef.current) {
      const source = lastShownRef.current.initial
      setName(source?.name ?? '')
      setStatus(source?.status ?? 'active')
      setProgress(String(source?.progress ?? 0))
      setSummary(source?.summary ?? '')
      setNameError(null)
    }
    wasOpenRef.current = open
  }, [open])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmedName = name.trim()
    if (!trimmedName) {
      setNameError('请输入项目名称')
      nameRef.current?.focus()
      return
    }
    const parsedProgress = Number(progress)
    const safeProgress = Number.isFinite(parsedProgress)
      ? Math.min(100, Math.max(0, Math.round(parsedProgress)))
      : 0
    onSubmit({
      name: trimmedName,
      status,
      progress: safeProgress,
      summary: summary.trim(),
    })
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose()
      }}
      title={isEdit ? '编辑项目' : '新建项目'}
      description={
        isEdit
          ? '保存后项目会移动到列表顶部，并反映在状态概览与最近活动中。'
          : '填写基础信息，创建后会出现在列表顶部。'
      }
      icon={isEdit ? <Pencil aria-hidden className="size-4" /> : <Plus aria-hidden className="size-4" />}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            取消
          </Button>
          <Button type="submit" form={formId}>
            {isEdit ? '保存更改' : '创建项目'}
          </Button>
        </>
      }
    >
      <form id={formId} noValidate onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="project-name" className="mb-1.5 block text-xs font-medium text-admin-ink">
            项目名称
            <span className="ml-1.5 font-normal text-admin-ink-muted">必填</span>
          </label>
          <Input
            ref={nameRef}
            id="project-name"
            data-autofocus
            required
            aria-required="true"
            value={name}
            onChange={(event) => {
              setName(event.target.value)
              if (nameError) setNameError(null)
            }}
            invalid={Boolean(nameError)}
            aria-describedby={nameError ? 'project-name-error' : undefined}
            placeholder="例如：设计系统 2.0"
            maxLength={40}
            autoComplete="off"
          />
          {nameError ? (
            <span id="project-name-error" className="mt-1.5 block text-xs text-admin-danger">
              {nameError}
            </span>
          ) : null}
        </div>

        <div>
          <label htmlFor="project-status" className="mb-1.5 block text-xs font-medium text-admin-ink">
            状态
          </label>
          <Select
            id="project-status"
            value={status}
            onChange={(event) => setStatus(event.target.value as ProjectStatus)}
          >
            <option value="active">进行中</option>
            <option value="review">待确认</option>
            <option value="archived">已归档</option>
          </Select>
        </div>

        <div>
          <label htmlFor="project-progress" className="mb-1.5 block text-xs font-medium text-admin-ink">
            进度（%）
          </label>
          <Input
            id="project-progress"
            type="number"
            inputMode="numeric"
            min={0}
            max={100}
            step={5}
            value={progress}
            onChange={(event) => setProgress(event.target.value)}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="project-summary" className="mb-1.5 block text-xs font-medium text-admin-ink">
            说明
          </label>
          <Textarea
            id="project-summary"
            rows={3}
            value={summary}
            onChange={(event) => setSummary(event.target.value)}
            placeholder="一句话说明这个项目要解决什么（选填）"
            maxLength={120}
          />
        </div>
      </form>
    </Dialog>
  )
}
