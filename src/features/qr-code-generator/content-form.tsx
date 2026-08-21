"use client";

import { Globe, Mail, ScanLine, Wifi } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

import type { ContentType, FormState } from "./types";

export function ContentForm({
  contentType,
  form,
  setContentType,
  setFormValue,
}: {
  contentType: ContentType;
  form: FormState;
  setContentType: (value: ContentType) => void;
  setFormValue: <Key extends keyof FormState>(
    key: Key,
    value: FormState[Key],
  ) => void;
}) {
  return (
    <Tabs
      value={contentType}
      onValueChange={(value) => setContentType(value as ContentType)}
    >
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="url">
          <Globe />
          網址
        </TabsTrigger>
        <TabsTrigger value="text">
          <ScanLine />
          文字
        </TabsTrigger>
        <TabsTrigger value="wifi">
          <Wifi />
          Wi-Fi
        </TabsTrigger>
        <TabsTrigger value="email">
          <Mail />
          Email
        </TabsTrigger>
      </TabsList>
      <Card className="mt-4">
        <CardHeader>
          <CardTitle className="font-semibold">內容</CardTitle>
          <CardDescription>
            這些資料只在目前頁面狀態中使用，不會上傳或儲存資料。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <TabsContent value="url" className="mt-0">
            <Field>
              <FieldLabel>網址</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <Globe />
                </InputGroupAddon>
                <InputGroupInput
                  value={form.url}
                  onChange={(event) => setFormValue("url", event.target.value)}
                  placeholder="輸入網址"
                />
              </InputGroup>
              <FieldDescription>沒有輸入協定時會自動補上 https://。</FieldDescription>
            </Field>
          </TabsContent>
          <TabsContent value="text" className="mt-0">
            <Field>
              <FieldLabel>文字內容</FieldLabel>
              <Textarea
                value={form.text}
                onChange={(event) => setFormValue("text", event.target.value)}
                rows={4}
                placeholder="輸入文字"
              />
            </Field>
          </TabsContent>
          <TabsContent value="wifi" className="mt-0 grid gap-4 md:grid-cols-2">
            <Field>
              <FieldLabel>Wi-Fi 名稱</FieldLabel>
              <Input
                value={form.wifiSsid}
                onChange={(event) =>
                  setFormValue("wifiSsid", event.target.value)
                }
                placeholder="SSID"
              />
            </Field>
            <Field>
              <FieldLabel>密碼</FieldLabel>
              <Input
                value={form.wifiPassword}
                onChange={(event) =>
                  setFormValue("wifiPassword", event.target.value)
                }
                placeholder="Password"
                type="password"
              />
            </Field>
            <Field>
              <FieldLabel>加密方式</FieldLabel>
              <Select
                value={form.wifiEncryption}
                onValueChange={(value) =>
                  setFormValue(
                    "wifiEncryption",
                    value as FormState["wifiEncryption"],
                  )
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="WPA">WPA/WPA2</SelectItem>
                  <SelectItem value="WEP">WEP</SelectItem>
                  <SelectItem value="nopass">無密碼</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <div className="flex items-end gap-3 rounded-lg border p-3">
              <Switch
                checked={form.wifiHidden}
                onCheckedChange={(checked) =>
                  setFormValue("wifiHidden", checked)
                }
                id="wifi-hidden"
              />
              <Label htmlFor="wifi-hidden">隱藏網路</Label>
            </div>
          </TabsContent>
          <TabsContent value="email" className="mt-0 grid gap-4 md:grid-cols-2">
            <Field className="md:col-span-2">
              <FieldLabel>Email</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <Mail />
                </InputGroupAddon>
                <InputGroupInput
                  value={form.email}
                  onChange={(event) =>
                    setFormValue("email", event.target.value)
                  }
                  placeholder="hello@example.com"
                />
              </InputGroup>
            </Field>
            <Field>
              <FieldLabel>主旨</FieldLabel>
              <Input
                value={form.emailSubject}
                onChange={(event) =>
                  setFormValue("emailSubject", event.target.value)
                }
              />
            </Field>
            <Field>
              <FieldLabel>內文</FieldLabel>
              <Input
                value={form.emailBody}
                onChange={(event) =>
                  setFormValue("emailBody", event.target.value)
                }
              />
            </Field>
          </TabsContent>
        </CardContent>
      </Card>
    </Tabs>
  );
}
