// components/settings/security-settings.tsx
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Shield, Key, Eye, EyeOff, Check, X } from 'lucide-react'

export function SecuritySettings() {
  const [sessionTimeout, setSessionTimeout] = useState(30)
  const [phishingProtection, setPhishingProtection] = useState(true)
  const [transactionValidation, setTransactionValidation] = useState(true)
  const [showPrivateKey, setShowPrivateKey] = useState(false)

  const securityFeatures = [
    {
      name: 'Two-Factor Authentication',
      enabled: false,
      description: 'Add an extra layer of security to your account',
      action: 'Enable',
    },
    {
      name: 'Transaction Signing',
      enabled: true,
      description: 'Require confirmation for all transactions',
      action: 'Configure',
    },
    {
      name: 'Address Whitelisting',
      enabled: false,
      description: 'Only allow transactions to trusted addresses',
      action: 'Setup',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Security Level */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-green-600" />
              <div>
                <div className="font-semibold">Security Level: High</div>
                <div className="text-sm text-muted-foreground">
                  Your account is well protected
                </div>
              </div>
            </div>
            <Badge variant="default" className="bg-green-100 text-green-800">
              Secure
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Session Timeout */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label className="text-base">Session Timeout</Label>
          <Badge variant="secondary">{sessionTimeout} minutes</Badge>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[15, 30, 60, 0].map((time) => (
            <Button
              key={time}
              variant={sessionTimeout === time ? "default" : "outline"}
              onClick={() => setSessionTimeout(time)}
              className="flex flex-col h-16"
            >
              <span className="text-sm font-medium">
                {time === 0 ? 'Never' : `${time}m`}
              </span>
            </Button>
          ))}
        </div>
      </div>

      {/* Security Features */}
      <div className="space-y-4">
        <Label className="text-base">Security Features</Label>
        
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="phishing-protection" className="text-base">
              Phishing Protection
            </Label>
            <p className="text-sm text-muted-foreground">
              Warn about suspicious websites and transactions
            </p>
          </div>
          <Switch
            id="phishing-protection"
            checked={phishingProtection}
            onCheckedChange={setPhishingProtection}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="transaction-validation" className="text-base">
              Transaction Validation
            </Label>
            <p className="text-sm text-muted-foreground">
              Validate all transactions before signing
            </p>
          </div>
          <Switch
            id="transaction-validation"
            checked={transactionValidation}
            onCheckedChange={setTransactionValidation}
          />
        </div>
      </div>

      {/* Additional Security Features */}
      <div className="space-y-3">
        <Label className="text-base">Additional Security</Label>
        {securityFeatures.map((feature) => (
          <Card key={feature.name}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium flex items-center space-x-2">
                    <span>{feature.name}</span>
                    {feature.enabled ? (
                      <Check className="h-4 w-4 text-green-600" />
                    ) : (
                      <X className="h-4 w-4 text-red-600" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {feature.description}
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  {feature.action}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Private Key Warning */}
      <Card className="border-amber-200 bg-amber-50">
        <CardContent className="pt-6">
          <div className="flex items-start space-x-3">
            <Key className="h-5 w-5 text-amber-600 mt-0.5" />
            <div className="space-y-2">
              <div className="font-medium text-amber-800">Private Key Security</div>
              <p className="text-sm text-amber-700">
                Never share your private key with anyone. We will never ask for your private key.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="text-amber-700 border-amber-300"
                onClick={() => setShowPrivateKey(!showPrivateKey)}
              >
                {showPrivateKey ? (
                  <EyeOff className="h-4 w-4 mr-2" />
                ) : (
                  <Eye className="h-4 w-4 mr-2" />
                )}
                {showPrivateKey ? 'Hide' : 'Show'} Recovery Phrase
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}