// components/settings/general-settings.tsx
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Badge } from '@/components/ui/badge'
import { Save, RotateCcw } from 'lucide-react'

export function GeneralSettings() {
  const [slippage, setSlippage] = useState([0.5])
  const [deadline, setDeadline] = useState(20)
  const [autoRouter, setAutoRouter] = useState(true)
  const [expertMode, setExpertMode] = useState(false)
  const [language, setLanguage] = useState('en')

  const handleSave = () => {
    // 保存设置逻辑
    console.log('Saving general settings...')
  }

  const handleReset = () => {
    setSlippage([0.5])
    setDeadline(20)
    setAutoRouter(true)
    setExpertMode(false)
    setLanguage('en')
  }

  return (
    <div className="space-y-6">
      {/* Slippage Tolerance */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label htmlFor="slippage" className="text-base">
            Slippage Tolerance
          </Label>
          <Badge variant="secondary" className="text-sm">
            {slippage[0]}%
          </Badge>
        </div>
        <Slider
          id="slippage"
          value={slippage}
          onValueChange={setSlippage}
          max={5}
          step={0.1}
          className="w-full"
        />
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>0.1%</span>
          <span>5%</span>
        </div>
        <p className="text-sm text-muted-foreground">
          Your transaction will revert if the price changes unfavorably by more than this percentage.
        </p>
      </div>

      {/* Transaction Deadline */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label htmlFor="deadline" className="text-base">
            Transaction Deadline
          </Label>
          <Badge variant="secondary" className="text-sm">
            {deadline} minutes
          </Badge>
        </div>
        <Slider
          id="deadline"
          value={[deadline]}
          onValueChange={([value]) => setDeadline(value)}
          max={60}
          step={1}
          className="w-full"
        />
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>10min</span>
          <span>60min</span>
        </div>
      </div>

      {/* Language */}
      <div className="space-y-2">
        <Label htmlFor="language" className="text-base">
          Language
        </Label>
        <Select value={language} onValueChange={setLanguage}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="zh">中文</SelectItem>
            <SelectItem value="es">Español</SelectItem>
            <SelectItem value="fr">Français</SelectItem>
            <SelectItem value="ja">日本語</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Toggle Settings */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="auto-router" className="text-base">
              Auto Router
            </Label>
            <p className="text-sm text-muted-foreground">
              Use the advanced router for better prices
            </p>
          </div>
          <Switch
            id="auto-router"
            checked={autoRouter}
            onCheckedChange={setAutoRouter}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="expert-mode" className="text-base">
              Expert Mode
            </Label>
            <p className="text-sm text-muted-foreground">
              Allow high price impact trades and skip confirmation screens
            </p>
          </div>
          <Switch
            id="expert-mode"
            checked={expertMode}
            onCheckedChange={setExpertMode}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-3 pt-4">
        <Button onClick={handleSave} className="flex items-center space-x-2">
          <Save className="h-4 w-4" />
          <span>Save Changes</span>
        </Button>
        <Button variant="outline" onClick={handleReset} className="flex items-center space-x-2">
          <RotateCcw className="h-4 w-4" />
          <span>Reset to Defaults</span>
        </Button>
      </div>
    </div>
  )
}