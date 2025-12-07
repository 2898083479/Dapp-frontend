// components/settings/notification-settings.tsx
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Bell, MessageSquare, AlertTriangle, TrendingUp } from 'lucide-react'

export function NotificationSettings() {
  const [priceAlerts, setPriceAlerts] = useState(true)
  const [transactionAlerts, setTransactionAlerts] = useState(true)
  const [liquidityAlerts, setLiquidityAlerts] = useState(false)
  const [securityAlerts, setSecurityAlerts] = useState(true)
  const [newsUpdates, setNewsUpdates] = useState(false)
  const [notificationFrequency, setNotificationFrequency] = useState('instant')

  return (
    <div className="space-y-6">
      {/* Notification Frequency */}
      <div className="space-y-2">
        <Label htmlFor="frequency" className="text-base">
          Notification Frequency
        </Label>
        <Select value={notificationFrequency} onValueChange={setNotificationFrequency}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="instant">Instant</SelectItem>
            <SelectItem value="hourly">Hourly Digest</SelectItem>
            <SelectItem value="daily">Daily Digest</SelectItem>
            <SelectItem value="disabled">Disabled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Notification Types */}
      <div className="space-y-4">
        <Label className="text-base">Notification Types</Label>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              <div className="space-y-0.5">
                <Label htmlFor="price-alerts" className="text-base">
                  Price Alerts
                </Label>
                <p className="text-sm text-muted-foreground">
                  Get notified about significant price movements
                </p>
              </div>
            </div>
            <Switch
              id="price-alerts"
              checked={priceAlerts}
              onCheckedChange={setPriceAlerts}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Bell className="h-5 w-5 text-green-600" />
              <div className="space-y-0.5">
                <Label htmlFor="transaction-alerts" className="text-base">
                  Transaction Alerts
                </Label>
                <p className="text-sm text-muted-foreground">
                  Notifications for completed and failed transactions
                </p>
              </div>
            </div>
            <Switch
              id="transaction-alerts"
              checked={transactionAlerts}
              onCheckedChange={setTransactionAlerts}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
              <div className="space-y-0.5">
                <Label htmlFor="security-alerts" className="text-base">
                  Security Alerts
                </Label>
                <p className="text-sm text-muted-foreground">
                  Important security notifications and warnings
                </p>
              </div>
            </div>
            <Switch
              id="security-alerts"
              checked={securityAlerts}
              onCheckedChange={setSecurityAlerts}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <MessageSquare className="h-5 w-5 text-purple-600" />
              <div className="space-y-0.5">
                <Label htmlFor="news-updates" className="text-base">
                  News & Updates
                </Label>
                <p className="text-sm text-muted-foreground">
                  Platform updates and DeFi news
                </p>
              </div>
            </div>
            <Switch
              id="news-updates"
              checked={newsUpdates}
              onCheckedChange={setNewsUpdates}
            />
          </div>
        </div>
      </div>

      {/* Alert Thresholds */}
      <div className="space-y-4">
        <Label className="text-base">Alert Thresholds</Label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border rounded-lg space-y-2">
            <Label className="text-sm">Price Change</Label>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary">5%</Badge>
              <span className="text-sm text-muted-foreground">Minimum change</span>
            </div>
          </div>
          <div className="p-4 border rounded-lg space-y-2">
            <Label className="text-sm">Volume Spike</Label>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary">50%</Badge>
              <span className="text-sm text-muted-foreground">Volume increase</span>
            </div>
          </div>
        </div>
      </div>

      {/* Test Notification */}
      <div className="pt-4">
        <Button variant="outline">
          Send Test Notification
        </Button>
      </div>
    </div>
  )
}