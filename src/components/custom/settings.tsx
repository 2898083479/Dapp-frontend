// components/settings/settings-page.tsx
'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Settings2, Bell, Shield, Palette, Network, Wallet } from 'lucide-react'

// 导入各个设置组件
import { GeneralSettings } from '@/components/custom/settings/general-settings'
import { NotificationSettings } from '@/components/custom/settings/notification-settings'
import { SecuritySettings } from '@/components/custom/settings/security-settings'
import { AppearanceSettings } from '@/components/custom/settings/appearance-settings'
import { NetworkSettings } from '@/components/custom/settings/network-settings'
import { WalletSettings } from '@/components/custom/settings/wallet-settings'

const tabs = [
  {
    id: 'general',
    label: 'General',
    icon: Settings2,
    component: GeneralSettings,
    description: 'Basic application settings'
  },
  {
    id: 'wallet',
    label: 'Wallet',
    icon: Wallet,
    component: WalletSettings,
    description: 'Wallet connection preferences'
  },
  {
    id: 'network',
    label: 'Network',
    icon: Network,
    component: NetworkSettings,
    description: 'Blockchain network settings'
  },
  {
    id: 'notifications',
    label: 'Notifications',
    icon: Bell,
    component: NotificationSettings,
    description: 'Alert and notification preferences'
  },
  {
    id: 'security',
    label: 'Security',
    icon: Shield,
    component: SecuritySettings,
    description: 'Security and privacy settings'
  },
  {
    id: 'appearance',
    label: 'Appearance',
    icon: Palette,
    component: AppearanceSettings,
    description: 'Theme and display options'
  },
]

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general')

  return (
    <div className="container py-8">
      <div className="max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Settings</h1>
          <p className="text-muted-foreground">
            Manage your application preferences and security settings
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          {/* Tabs Navigation */}
          <TabsList className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 h-auto p-1 bg-muted/50">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="flex flex-col items-center justify-center h-20 p-2 data-[state=active]:bg-background"
                >
                  <Icon className="h-5 w-5 mb-2" />
                  <span className="text-xs font-medium">{tab.label}</span>
                </TabsTrigger>
              )
            })}
          </TabsList>

          {/* Tab Contents */}
          {tabs.map((tab) => {
            const Component = tab.component
            return (
              <TabsContent key={tab.id} value={tab.id} className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <tab.icon className="h-5 w-5" />
                      <span>{tab.label}</span>
                    </CardTitle>
                    <CardDescription>{tab.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Component />
                  </CardContent>
                </Card>
              </TabsContent>
            )
          })}
        </Tabs>
      </div>
    </div>
  )
}