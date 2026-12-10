import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SummaryCard({ label, value, hint, icon: Icon }) {
  return (
    <Card className="rounded-2xl border-white/10 bg-[#172238] text-white shadow-none">
      <CardHeader className="flex-row items-center justify-between space-y-0 p-5 pb-0">
        <CardTitle className="text-sm font-normal text-slate-400">{label}</CardTitle>
        {Icon && <Icon className="text-violet-300" size={22} />}
      </CardHeader>
      <CardContent className="p-5 pt-4">
        <p className="truncate text-2xl font-bold text-white">{value}</p>
        {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
      </CardContent>
    </Card>
  );
}
