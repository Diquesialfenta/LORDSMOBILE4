import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { 
  Search, 
  Filter, 
  SortAsc, 
  SortDesc, 
  Grid3X3, 
  List,
  X,
  Crown,
  Zap,
  MapPin,
  Users
} from "lucide-react";
import AccountCard from "@/components/AccountCard";

// Mock data - expanded set for filtering demonstration
const allAccounts = [
  // Emperor accounts
  {
    id: "1", title: "Emperor Account - 2.8B Power - K789 - Full Champion Gear", category: "Emperor",
    power: "2.8B", powerValue: 2800, realm: "789", price: "3,500", priceValue: 3500, priceType: "USD" as const,
    images: ["/placeholder.svg"], isVerified: true, isFeatured: true, intermediary: "TrustedGaming",
    dateAdded: "2024-01-15"
  },
  {
    id: "2", title: "Emperor 3.5B - Championship Ready - Migration Open", category: "Emperor",
    power: "3.5B", powerValue: 3500, realm: "456", price: "4,200", priceValue: 4200, priceType: "USD" as const,
    images: ["/placeholder.svg"], isVerified: true, isFeatured: true, intermediary: "EliteTraders",
    dateAdded: "2024-01-14"
  },
  {
    id: "3", title: "Emperor 1.9B - Great Investment - Active Guild", category: "Emperor",
    power: "1.9B", powerValue: 1900, realm: "234", price: "2,800", priceValue: 2800, priceType: "USD" as const,
    images: ["/placeholder.svg"], isVerified: true, isFeatured: false, intermediary: "SafeGaming",
    dateAdded: "2024-01-13"
  },
  // Full Champion accounts
  {
    id: "4", title: "Full Champion - 1.2B Power - Migration Ready - Premium Heroes", category: "Full Champion",
    power: "1.2B", powerValue: 1200, realm: "456", price: "1,800", priceValue: 1800, priceType: "USD" as const,
    images: ["/placeholder.svg"], isVerified: true, isFeatured: true, intermediary: "EliteTraders",
    dateAdded: "2024-01-12"
  },
  {
    id: "5", title: "Full Champ 980M - All Research Complete", category: "Full Champion",
    power: "980M", powerValue: 980, realm: "678", price: "1,450", priceValue: 1450, priceType: "USD" as const,
    images: ["/placeholder.svg"], isVerified: true, isFeatured: false, intermediary: "QuickSale",
    dateAdded: "2024-01-11"
  },
  {
    id: "6", title: "Champion Ready - 1.1B Power - Perfect Build", category: "Full Champion",
    power: "1.1B", powerValue: 1100, realm: "890", price: "1,650", priceValue: 1650, priceType: "USD" as const,
    images: ["/placeholder.svg"], isVerified: false, isFeatured: false, intermediary: "NewTrade",
    dateAdded: "2024-01-10"
  },
  // Semi Champion accounts
  {
    id: "7", title: "Semi Champ - 850M Power - Great Investment - Active Guild", category: "Semi Champion",
    power: "850M", powerValue: 850, realm: "234", price: "950", priceValue: 950, priceType: "USD" as const,
    images: ["/placeholder.svg"], isVerified: true, isFeatured: true, intermediary: "SafeGaming",
    dateAdded: "2024-01-09"
  },
  {
    id: "8", title: "Semi Champion 720M - Excellent Value", category: "Semi Champion",
    power: "720M", powerValue: 720, realm: "345", price: "780", priceValue: 780, priceType: "USD" as const,
    images: ["/placeholder.svg"], isVerified: true, isFeatured: false, intermediary: "BuildTrade",
    dateAdded: "2024-01-08"
  },
  {
    id: "9", title: "Semi Champ 680M - Ready to Grow", category: "Semi Champion",
    power: "680M", powerValue: 680, realm: "567", price: "720", priceValue: 720, priceType: "USD" as const,
    images: ["/placeholder.svg"], isVerified: false, isFeatured: false, intermediary: "GrowthGaming",
    dateAdded: "2024-01-07"
  },
  // Low Might accounts
  {
    id: "10", title: "Low Might Grower - 120M Power - Perfect for Building", category: "Low Might",
    power: "120M", powerValue: 120, realm: "567", price: "250", priceValue: 250, priceType: "USD" as const,
    images: ["/placeholder.svg"], isVerified: false, isFeatured: true, intermediary: "StartGaming",
    dateAdded: "2024-01-06"
  },
  {
    id: "11", title: "Starter Special - 85M Power - Clean Build", category: "Low Might",
    power: "85M", powerValue: 85, realm: "123", price: "180", priceValue: 180, priceType: "USD" as const,
    images: ["/placeholder.svg"], isVerified: false, isFeatured: false, intermediary: "FreshStart",
    dateAdded: "2024-01-05"
  },
  {
    id: "12", title: "Beginner Account - 45M Power - Great Start", category: "Low Might",
    power: "45M", powerValue: 45, realm: "789", price: "120", priceValue: 120, priceType: "USD" as const,
    images: ["/placeholder.svg"], isVerified: true, isFeatured: false, intermediary: "BeginnerHelp",
    dateAdded: "2024-01-04"
  }
];

const categories = ["Emperor", "Full Champion", "Semi Champion", "Low Might"];
const intermediaries = ["TrustedGaming", "EliteTraders", "SafeGaming", "QuickSale", "BuildTrade", "NewTrade", "StartGaming", "FreshStart", "GrowthGaming", "BeginnerHelp"];
const sortOptions = [
  { value: "dateDesc", label: "Newest First" },
  { value: "dateAsc", label: "Oldest First" },
  { value: "priceAsc", label: "Price: Low to High" },
  { value: "priceDesc", label: "Price: High to Low" },
  { value: "powerAsc", label: "Power: Low to High" },
  { value: "powerDesc", label: "Power: High to Low" },
];

export default function AccountsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // State for filters
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedIntermediaries, setSelectedIntermediaries] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [powerRange, setPowerRange] = useState([0, 4000]);
  const [realmFilter, setRealmFilter] = useState("");
  const [sortBy, setSortBy] = useState("dateDesc");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showVerifiedOnly, setShowVerifiedOnly] = useState(false);
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(searchParams.get("filter") === "featured");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Filter and sort accounts
  const filteredAccounts = useMemo(() => {
    let filtered = allAccounts.filter(account => {
      // Search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (!account.title.toLowerCase().includes(query) &&
            !account.category.toLowerCase().includes(query) &&
            !account.power.toLowerCase().includes(query) &&
            !account.realm.includes(query)) {
          return false;
        }
      }

      // Category filter
      if (selectedCategories.length > 0 && !selectedCategories.includes(account.category)) {
        return false;
      }

      // Intermediary filter
      if (selectedIntermediaries.length > 0 && !selectedIntermediaries.includes(account.intermediary)) {
        return false;
      }

      // Price range
      if (account.priceValue < priceRange[0] || account.priceValue > priceRange[1]) {
        return false;
      }

      // Power range
      if (account.powerValue < powerRange[0] || account.powerValue > powerRange[1]) {
        return false;
      }

      // Realm filter
      if (realmFilter && !account.realm.includes(realmFilter)) {
        return false;
      }

      // Verified only
      if (showVerifiedOnly && !account.isVerified) {
        return false;
      }

      // Featured only
      if (showFeaturedOnly && !account.isFeatured) {
        return false;
      }

      return true;
    });

    // Sort accounts
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "dateAsc":
          return new Date(a.dateAdded).getTime() - new Date(b.dateAdded).getTime();
        case "dateDesc":
          return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
        case "priceAsc":
          return a.priceValue - b.priceValue;
        case "priceDesc":
          return b.priceValue - a.priceValue;
        case "powerAsc":
          return a.powerValue - b.powerValue;
        case "powerDesc":
          return b.powerValue - a.powerValue;
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchQuery, selectedCategories, selectedIntermediaries, priceRange, powerRange, realmFilter, sortBy, showVerifiedOnly, showFeaturedOnly]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
    setSelectedIntermediaries([]);
    setPriceRange([0, 5000]);
    setPowerRange([0, 4000]);
    setRealmFilter("");
    setShowVerifiedOnly(false);
    setShowFeaturedOnly(false);
    setSearchParams({});
  };

  const activeFiltersCount = [
    searchQuery,
    selectedCategories.length > 0,
    selectedIntermediaries.length > 0,
    priceRange[0] > 0 || priceRange[1] < 5000,
    powerRange[0] > 0 || powerRange[1] < 4000,
    realmFilter,
    showVerifiedOnly,
    showFeaturedOnly
  ].filter(Boolean).length;

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <Label htmlFor="search">Search Accounts</Label>
        <div className="relative mt-2">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            id="search"
            placeholder="Search by title, category, power..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Quick Filters */}
      <div className="space-y-3">
        <Label>Quick Filters</Label>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Checkbox 
              id="verified" 
              checked={showVerifiedOnly}
              onCheckedChange={(checked) => setShowVerifiedOnly(!!checked)}
            />
            <Label htmlFor="verified" className="text-sm">Verified Only</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox 
              id="featured" 
              checked={showFeaturedOnly}
              onCheckedChange={(checked) => setShowFeaturedOnly(!!checked)}
            />
            <Label htmlFor="featured" className="text-sm">Featured Only</Label>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-3">
        <Label>Categories</Label>
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={category}
                checked={selectedCategories.includes(category)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setSelectedCategories([...selectedCategories, category]);
                  } else {
                    setSelectedCategories(selectedCategories.filter(c => c !== category));
                  }
                }}
              />
              <Label htmlFor={category} className="text-sm">{category}</Label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-3">
        <Label>Price Range (USD)</Label>
        <div className="px-2">
          <Slider
            value={priceRange}
            onValueChange={setPriceRange}
            max={5000}
            min={0}
            step={50}
            className="mt-2"
          />
          <div className="flex justify-between text-sm text-muted-foreground mt-2">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Power Range */}
      <div className="space-y-3">
        <Label>Power Range (Millions)</Label>
        <div className="px-2">
          <Slider
            value={powerRange}
            onValueChange={setPowerRange}
            max={4000}
            min={0}
            step={50}
            className="mt-2"
          />
          <div className="flex justify-between text-sm text-muted-foreground mt-2">
            <span>{powerRange[0]}M</span>
            <span>{powerRange[1]}M</span>
          </div>
        </div>
      </div>

      {/* Realm Filter */}
      <div className="space-y-3">
        <Label htmlFor="realm">Realm (K)</Label>
        <Input
          id="realm"
          placeholder="e.g. 789"
          value={realmFilter}
          onChange={(e) => setRealmFilter(e.target.value)}
        />
      </div>

      {/* Intermediaries */}
      <div className="space-y-3">
        <Label>Intermediaries</Label>
        <div className="space-y-2 max-h-40 overflow-y-auto">
          {intermediaries.map((intermediary) => (
            <div key={intermediary} className="flex items-center space-x-2">
              <Checkbox
                id={intermediary}
                checked={selectedIntermediaries.includes(intermediary)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setSelectedIntermediaries([...selectedIntermediaries, intermediary]);
                  } else {
                    setSelectedIntermediaries(selectedIntermediaries.filter(i => i !== intermediary));
                  }
                }}
              />
              <Label htmlFor={intermediary} className="text-sm">{intermediary}</Label>
            </div>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      {activeFiltersCount > 0 && (
        <Button variant="outline" onClick={clearFilters} className="w-full">
          <X className="mr-2 h-4 w-4" />
          Clear All Filters ({activeFiltersCount})
        </Button>
      )}
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-cinzel mb-2">All Accounts</h1>
        <p className="text-muted-foreground">
          Browse and filter Lords Mobile accounts by category, power, realm, and more.
        </p>
      </div>

      <div className="flex gap-6">
        {/* Desktop Filters Sidebar */}
        <div className="hidden lg:block w-80 shrink-0">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filters
                {activeFiltersCount > 0 && (
                  <Badge variant="secondary">{activeFiltersCount}</Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="max-h-[calc(100vh-200px)] overflow-y-auto">
              <FilterContent />
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            {/* Mobile Filter Button */}
            <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="lg:hidden">
                  <Filter className="mr-2 h-4 w-4" />
                  Filters
                  {activeFiltersCount > 0 && (
                    <Badge variant="secondary" className="ml-2">{activeFiltersCount}</Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80">
                <div className="mt-6">
                  <FilterContent />
                </div>
              </SheetContent>
            </Sheet>

            <div className="flex flex-1 gap-4">
              {/* Sort */}
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* View Mode */}
              <div className="flex gap-1">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-6 flex items-center justify-between">
            <p className="text-muted-foreground">
              Showing {filteredAccounts.length} of {allAccounts.length} accounts
            </p>
            {activeFiltersCount > 0 && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                Clear all filters
              </Button>
            )}
          </div>

          {/* Active Filters */}
          {activeFiltersCount > 0 && (
            <div className="mb-6 flex flex-wrap gap-2">
              {searchQuery && (
                <Badge variant="secondary" className="gap-2">
                  Search: {searchQuery}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setSearchQuery("")} />
                </Badge>
              )}
              {selectedCategories.map((category) => (
                <Badge key={category} variant="secondary" className="gap-2">
                  {category}
                  <X 
                    className="h-3 w-3 cursor-pointer" 
                    onClick={() => setSelectedCategories(selectedCategories.filter(c => c !== category))}
                  />
                </Badge>
              ))}
              {showVerifiedOnly && (
                <Badge variant="secondary" className="gap-2">
                  Verified Only
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setShowVerifiedOnly(false)} />
                </Badge>
              )}
              {showFeaturedOnly && (
                <Badge variant="secondary" className="gap-2">
                  Featured Only
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setShowFeaturedOnly(false)} />
                </Badge>
              )}
            </div>
          )}

          {/* Accounts Grid/List */}
          {filteredAccounts.length > 0 ? (
            <div className={viewMode === "grid" 
              ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" 
              : "space-y-4"
            }>
              {filteredAccounts.map((account) => (
                <AccountCard
                  key={account.id}
                  {...account}
                  className={viewMode === "list" ? "flex flex-row max-w-none" : ""}
                />
              ))}
            </div>
          ) : (
            <Card className="text-center py-12">
              <CardContent>
                <Crown className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No accounts found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your filters or search criteria.
                </p>
                <Button onClick={clearFilters}>Clear All Filters</Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
