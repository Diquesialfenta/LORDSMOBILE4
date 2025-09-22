import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Crown,
  Clock,
  TrendingUp,
  CheckCircle,
  Users,
  Shield,
  Zap,
  Star,
  DollarSign,
  Calculator,
  MessageCircle
} from "lucide-react";
import { Link } from "react-router-dom";
import AccountSection from "@/components/AccountSection";
import { useI18n } from "@/i18n/I18nProvider";

// Mock data for accounts
const featuredAccounts = [
  {
    id: "1",
    title: "Emperor Account - 2.8B Power - K789 - Full Champion Gear",
    category: "Emperor",
    power: "2.8B",
    realm: "789",
    price: "3,500",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: true,
    isFeatured: true,
    intermediary: "TrustedGaming"
  },
  {
    id: "2", 
    title: "Full Champion - 1.2B Power - Migration Ready - Premium Heroes",
    category: "Full Champion",
    power: "1.2B",
    realm: "456",
    price: "1,800",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: true,
    isFeatured: true,
    intermediary: "EliteTraders"
  },
  {
    id: "3",
    title: "Semi Champ - 850M Power - Great Investment - Active Guild",
    category: "Semi Champion", 
    power: "850M",
    realm: "234",
    price: "950",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: true,
    isFeatured: true,
    intermediary: "SafeGaming"
  },
  {
    id: "4",
    title: "Low Might Grower - 120M Power - Perfect for Building",
    category: "Low Might",
    power: "120M", 
    realm: "567",
    price: "250",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: false,
    isFeatured: true,
    intermediary: "StartGaming"
  }
];

const latestAccounts = [
  {
    id: "5",
    title: "Fresh Emperor - 1.8B Power - Recently Built - K890",
    category: "Emperor",
    power: "1.8B",
    realm: "890",
    price: "2,200",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: true,
    intermediary: "NewTrade"
  },
  {
    id: "6",
    title: "Champion Ready - 900M Power - All Research Done",
    category: "Full Champion",
    power: "900M", 
    realm: "345",
    price: "1,200",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: true,
    intermediary: "QuickSale"
  },
  {
    id: "7",
    title: "Builder Special - 650M Power - Max Buildings",
    category: "Semi Champion",
    power: "650M",
    realm: "678",
    price: "750",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: false,
    intermediary: "BuildTrade"
  },
  {
    id: "8",
    title: "Starter Package - 45M Power - Clean Account",
    category: "Low Might",
    power: "45M",
    realm: "123",
    price: "80",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: false,
    intermediary: "FreshStart"
  }
];

const popularAccounts = [
  {
    id: "9",
    title: "Most Viewed - 2.1B Emperor - Championship Ready",
    category: "Emperor",
    power: "2.1B",
    realm: "999",
    price: "2,800",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: true,
    isFeatured: false,
    intermediary: "PopularChoice"
  },
  {
    id: "10",
    title: "Hot Deal - 1.5B Full Champ - Limited Time",
    category: "Full Champion",
    power: "1.5B",
    realm: "777",
    price: "1,600",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: true,
    intermediary: "HotDeals"
  },
  {
    id: "11",
    title: "Trending - 800M Semi Champ - Great Value",
    category: "Semi Champion",
    power: "800M",
    realm: "444",
    price: "850",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: true,
    intermediary: "TrendSetters"
  },
  {
    id: "12",
    title: "Beginner Favorite - 180M Power - Easy Start",
    category: "Low Might",
    power: "180M",
    realm: "111",
    price: "320",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: false,
    intermediary: "BeginnerFriend"
  }
];

const recentlySold = [
  {
    id: "13",
    title: "SOLD - Emperor 3.2B Power - Record Sale",
    category: "Emperor",
    power: "3.2B",
    realm: "888",
    price: "4,200",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: true,
    intermediary: "RecordSales"
  },
  {
    id: "14",
    title: "SOLD - Champion 1.1B - Quick Transaction",
    category: "Full Champion",
    power: "1.1B",
    realm: "666",
    price: "1,450",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: true,
    intermediary: "QuickTrade"
  },
  {
    id: "15",
    title: "SOLD - Semi Champ 750M - Satisfied Customer",
    category: "Semi Champion",
    power: "750M",
    realm: "333",
    price: "680",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: true,
    intermediary: "HappyBuyer"
  },
  {
    id: "16",
    title: "SOLD - Starter 95M - Perfect for New Player",
    category: "Low Might",
    power: "95M",
    realm: "222",
    price: "150",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: false,
    intermediary: "NewPlayerHelp"
  }
];

const stats = [
  { icon: Users, labelKey: "home.stats.activeTraders", value: "12,500+", descKey: "home.stats.activeTraders.desc" },
  { icon: Shield, labelKey: "home.stats.safe", value: "98.7%", descKey: "home.stats.safe.desc" },
  { icon: DollarSign, labelKey: "home.stats.total", value: "$2.8M+", descKey: "home.stats.total.desc" },
  { icon: CheckCircle, labelKey: "home.stats.sold", value: "8,400+", descKey: "home.stats.sold.desc" },
];

export default function Index() {
  const [searchQuery, setSearchQuery] = useState("");
  const { t } = useI18n();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative min-h-[70vh] py-24 md:py-32 bg-center bg-cover"
        style={{
          backgroundImage:
            'url("https://cdn.builder.io/api/v1/image/assets%2F7419dc2aa296452c903e11d1bbcb25ef%2F2a5dfde84a3f4ad585d231d45c1e7e76?format=webp&width=1600")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/50 to-background/80" />
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <Badge className="bg-gold text-gold-foreground text-sm px-4 py-2">
                {t("home.tag")}
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold font-cinzel bg-gradient-to-r from-gold via-gold-light to-gold bg-clip-text text-transparent">
                {t("home.title")}
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                {t("home.subtitle")}
              </p>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder={t("home.search.placeholder")}
                    className="pl-10 h-12 text-lg"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Link to={`/accounts${searchQuery ? `?search=${encodeURIComponent(searchQuery)}` : ''}`}>
                  <Button size="lg" className="h-12 bg-gradient-gold">
                    {t("common.searchAccounts")}
                  </Button>
                </Link>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/calculators/gems">
                <Button variant="outline" size="lg" className="group">
                  <Calculator className="mr-2 h-5 w-5 group-hover:text-gold transition-colors" />
                  {t("nav.calculators.gems")}
                </Button>
              </Link>
              <Link to="/calculators/troops">
                <Button variant="outline" size="lg" className="group">
                  <Zap className="mr-2 h-5 w-5 group-hover:text-gold transition-colors" />
                  {t("nav.calculators.troops")}
                </Button>
              </Link>
              <Link to="/publish">
                <Button variant="outline" size="lg" className="group">
                  <MessageCircle className="mr-2 h-5 w-5 group-hover:text-gold transition-colors" />
                  {t("home.actions.sell")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center space-y-2">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-royal rounded-lg mb-3">
                    <Icon className="h-6 w-6 text-gold" />
                  </div>
                  <div className="text-2xl font-bold text-gold">{stat.value}</div>
                  <div className="font-medium">{t(stat.labelKey)}</div>
                  <div className="text-sm text-muted-foreground">{t(stat.descKey)}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Accounts */}
      <AccountSection
        title={t("home.sections.featured")}
        description={t("home.sections.featured.desc")}
        accounts={featuredAccounts}
        viewAllLink="/accounts?filter=featured"
        icon={Crown}
      />

      {/* Latest Accounts */}
      <div className="bg-card/30">
        <AccountSection
          title={t("home.sections.latest")}
          description={t("home.sections.latest.desc")}
          accounts={latestAccounts}
          viewAllLink="/accounts?sort=latest"
          icon={Clock}
        />
      </div>

      {/* Most Popular */}
      <AccountSection
        title={t("home.sections.popular")}
        description={t("home.sections.popular.desc")}
        accounts={popularAccounts}
        viewAllLink="/accounts?sort=popular"
        icon={TrendingUp}
      />

      {/* Recently Sold */}
      <div className="bg-card/30">
        <AccountSection
          title={t("home.sections.sold")}
          description={t("home.sections.sold.desc")}
          accounts={recentlySold}
          viewAllLink="/accounts?filter=sold"
          icon={CheckCircle}
        />
      </div>

      {/* Trust & Safety Section */}
      <section className="py-16 bg-gradient-royal">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold font-cinzel text-white">
                {t("home.trust.title")}
              </h2>
              <p className="text-royal-foreground/80 text-lg">
                {t("home.trust.subtitle")}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-background/10 border-royal-foreground/20">
                <CardHeader className="text-center">
                  <Shield className="h-12 w-12 text-gold mx-auto mb-4" />
                  <CardTitle className="text-royal-foreground">{t("home.trust.card.intermediaries.title")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-royal-foreground/80">
                    {t("home.trust.card.intermediaries.desc")}
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="bg-background/10 border-royal-foreground/20">
                <CardHeader className="text-center">
                  <MessageCircle className="h-12 w-12 text-gold mx-auto mb-4" />
                  <CardTitle className="text-royal-foreground">{t("home.trust.card.support.title")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-royal-foreground/80">
                    {t("home.trust.card.support.desc")}
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="bg-background/10 border-royal-foreground/20">
                <CardHeader className="text-center">
                  <Star className="h-12 w-12 text-gold mx-auto mb-4" />
                  <CardTitle className="text-royal-foreground">{t("home.trust.card.quality.title")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-royal-foreground/80">
                    {t("home.trust.card.quality.desc")}
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
