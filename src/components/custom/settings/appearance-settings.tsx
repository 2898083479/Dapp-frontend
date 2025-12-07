// components/settings/appearance-settings.tsx
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Switch } from '@/components/ui/switch'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Moon, Sun, Monitor, Palette, Type, Layout, Eye } from 'lucide-react'

const themes = [
  { id: 'light', name: 'Light', icon: Sun },
  { id: 'dark', name: 'Dark', icon: Moon },
  { id: 'system', name: 'System', icon: Monitor },
]

const accentColors = [
  { id: 'blue', name: 'Blue', value: '#3b82f6' },
  { id: 'green', name: 'Green', value: '#10b981' },
  { id: 'purple', name: 'Purple', value: '#8b5cf6' },
  { id: 'orange', name: 'Orange', value: '#f59e0b' },
  { id: 'pink', name: 'Pink', value: '#ec4899' },
]

const fontSizes = [
  { id: 'small', name: 'Small', size: '14px' },
  { id: 'medium', name: 'Medium', size: '16px' },
  { id: 'large', name: 'Large', size: '18px' },
]

export function AppearanceSettings() {
  const [theme, setTheme] = useState('system')
  const [accentColor, setAccentColor] = useState('blue')
  const [fontSize, setFontSize] = useState('medium')
  const [compactMode, setCompactMode] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [highContrast, setHighContrast] = useState(false)

  const previewStyles = {
    fontSize: fontSizes.find(f => f.id === fontSize)?.size || '16px'
  }

  return (
    <div className="space-y-6">
      {/* Theme Selection */}
      <div className="space-y-4">
        <Label className="text-base">Theme</Label>
        <RadioGroup value={theme} onValueChange={setTheme} className="grid grid-cols-3 gap-4">
          {themes.map((themeOption) => {
            const Icon = themeOption.icon
            return (
              <div key={themeOption.id}>
                <RadioGroupItem
                  value={themeOption.id}
                  id={themeOption.id}
                  className="peer sr-only"
                />
                <Label
                  htmlFor={themeOption.id}
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <Icon className="mb-3 h-6 w-6" />
                  {themeOption.name}
                </Label>
              </div>
            )
          })}
        </RadioGroup>
      </div>

      {/* Accent Color */}
      <div className="space-y-4">
        <Label className="text-base">Accent Color</Label>
        <div className="grid grid-cols-5 gap-3">
          {accentColors.map((color) => (
            <Button
              key={color.id}
              variant="outline"
              className={`h-12 relative ${
                accentColor === color.id ? 'ring-2 ring-primary ring-offset-2' : ''
              }`}
              onClick={() => setAccentColor(color.id)}
              style={{ 
                backgroundColor: color.value,
                borderColor: accentColor === color.id ? color.value : 'transparent'
              }}
            >
              {accentColor === color.id && (
                <Palette className="h-4 w-4 text-white" />
              )}
            </Button>
          ))}
        </div>
      </div>

      {/* Font Size */}
      <div className="space-y-4">
        <Label htmlFor="font-size" className="text-base flex items-center space-x-2">
          <Type className="h-4 w-4" />
          <span>Font Size</span>
        </Label>
        <Select value={fontSize} onValueChange={setFontSize}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {fontSizes.map((size) => (
              <SelectItem key={size.id} value={size.id}>
                <div className="flex items-center space-x-2">
                  <span>{size.name}</span>
                  <Badge variant="outline" className="text-xs">
                    {size.size}
                  </Badge>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Font Size Preview */}
        <Card>
          <CardContent className="pt-6">
            <div style={previewStyles} className="space-y-2">
              <div className="font-semibold">Preview Text</div>
              <p className="text-muted-foreground">
                This is how your text will appear with the selected font size.
              </p>
              <div className="text-sm">
                <code>Token balance: 1.2345 ETH</code>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Display Options */}
      <div className="space-y-4">
        <Label className="text-base flex items-center space-x-2">
          <Layout className="h-4 w-4" />
          <span>Display Options</span>
        </Label>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="compact-mode" className="text-base">
                Compact Mode
              </Label>
              <p className="text-sm text-muted-foreground">
                Reduce padding and spacing for more compact layouts
              </p>
            </div>
            <Switch
              id="compact-mode"
              checked={compactMode}
              onCheckedChange={setCompactMode}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="reduced-motion" className="text-base">
                Reduced Motion
              </Label>
              <p className="text-sm text-muted-foreground">
                Minimize animations and transitions
              </p>
            </div>
            <Switch
              id="reduced-motion"
              checked={reducedMotion}
              onCheckedChange={setReducedMotion}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="high-contrast" className="text-base">
                High Contrast
              </Label>
              <p className="text-sm text-muted-foreground">
                Increase color contrast for better readability
              </p>
            </div>
            <Switch
              id="high-contrast"
              checked={highContrast}
              onCheckedChange={setHighContrast}
            />
          </div>
        </div>
      </div>

      {/* Data Display Preferences */}
      <div className="space-y-4">
        <Label className="text-base flex items-center space-x-2">
          <Eye className="h-4 w-4" />
          <span>Data Display</span>
        </Label>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-2">
                <Label className="text-sm">Number Format</Label>
                <Select defaultValue="standard">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">1,234.56</SelectItem>
                    <SelectItem value="compact">1.23K</SelectItem>
                    <SelectItem value="decimal">1234.56</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="space-y-2">
                <Label className="text-sm">Currency Display</Label>
                <Select defaultValue="usd">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="usd">USD ($)</SelectItem>
                    <SelectItem value="eur">EUR (€)</SelectItem>
                    <SelectItem value="crypto">Crypto (ETH)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Preview Section */}
      <Card className="border-dashed">
        <CardContent className="pt-6">
          <div className="space-y-4">
            <Label className="text-base">Live Preview</Label>
            <div className={`p-4 rounded-lg border-2 ${
              theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'
            }`}>
              <div className="flex items-center justify-between mb-4">
                <div className="font-semibold">ETH/USDC</div>
                <Badge 
                  variant="secondary"
                  style={{ 
                    backgroundColor: accentColors.find(c => c.id === accentColor)?.value,
                    color: 'white'
                  }}
                >
                  Active
                </Badge>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Price</span>
                  <span>$2,500.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>24h Change</span>
                  <span className="text-green-600">+2.5%</span>
                </div>
              </div>
              <Button 
                className="w-full mt-4"
                style={{ 
                  backgroundColor: accentColors.find(c => c.id === accentColor)?.value
                }}
              >
                Trade Now
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              This preview shows how your settings affect the interface
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex space-x-3 pt-4">
        <Button 
          className="flex-1"
          style={{ 
            backgroundColor: accentColors.find(c => c.id === accentColor)?.value
          }}
        >
          Apply Changes
        </Button>
        <Button variant="outline" onClick={() => {
          setTheme('system')
          setAccentColor('blue')
          setFontSize('medium')
          setCompactMode(false)
          setReducedMotion(false)
          setHighContrast(false)
        }}>
          Reset to Defaults
        </Button>
      </div>
    </div>
  )
}