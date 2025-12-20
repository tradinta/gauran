import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Wallet } from "lucide-react";

export default function WalletView() {
  return (
    <main className="relative pt-32 pb-12 px-6 max-w-4xl mx-auto z-10">
      <div className="text-center">
        <div className="inline-block p-4 bg-primary/10 rounded-xl border border-primary/20 mb-6">
            <Wallet className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight leading-tight">
          Wallet Coming Soon
        </h1>
        <p className="text-slate-400 max-w-xl mx-auto text-lg font-light">
          Manage your campaign funds, track payouts, and handle all your transactions securely in one place.
        </p>
      </div>

       <Card className="mt-12 bg-slate-900/40 border-white/10 text-center">
            <CardHeader>
                <CardTitle className="text-slate-400">Feature Under Development</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-slate-500">We are working hard to bring you a seamless and secure wallet experience.</p>
            </CardContent>
        </Card>
    </main>
  );
}
