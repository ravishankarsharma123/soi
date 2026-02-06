"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Zap, TrendingDown, Calendar, DollarSign } from "lucide-react";

export default function Calculator() {
  const [monthlyBill, setMonthlyBill] = useState(5000);
  const [roofArea, setRoofArea] = useState(300);
  const [results, setResults] = useState<any>(null);

  const calculateSavings = () => {
    // Simplified calculation logic
    const avgUnitsPerMonth = monthlyBill / 8; // Assuming ₹8 per unit
    const systemSize = Math.min(roofArea / 100, avgUnitsPerMonth / 120); // kW
    const annualGeneration = systemSize * 1200; // kWh per year
    const annualSavings = annualGeneration * 8; // ₹ per year
    const systemCost = systemSize * 60000; // ₹60k per kW
    const paybackPeriod = systemCost / annualSavings;
    const savings25Years = (annualSavings * 25) - systemCost;

    setResults({
      systemSize: systemSize.toFixed(1),
      annualGeneration: Math.round(annualGeneration),
      annualSavings: Math.round(annualSavings),
      systemCost: Math.round(systemCost),
      paybackPeriod: paybackPeriod.toFixed(1),
      savings25Years: Math.round(savings25Years),
    });
  };

  return (
    <div className="pt-20">
      <section className="py-20 bg-linear-to-br from-orange-50 to-yellow-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Solar Savings Calculator</h1>
            <p className="text-xl text-gray-700">
              Find out how much you can save by switching to solar energy
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Input Section */}
            <Card>
              <CardHeader>
                <CardTitle>Enter Your Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="monthlyBill">Monthly Electricity Bill (₹)</Label>
                  <Input
                    id="monthlyBill"
                    type="number"
                    value={monthlyBill}
                    onChange={(e) => setMonthlyBill(Number(e.target.value))}
                    className="mt-2"
                  />
                  <Slider
                    value={[monthlyBill]}
                    onValueChange={(value) => setMonthlyBill(value[0])}
                    min={1000}
                    max={20000}
                    step={500}
                    className="mt-4"
                  />
                </div>

                <div>
                  <Label htmlFor="roofArea">Available Roof Area (sq ft)</Label>
                  <Input
                    id="roofArea"
                    type="number"
                    value={roofArea}
                    onChange={(e) => setRoofArea(Number(e.target.value))}
                    className="mt-2"
                  />
                  <Slider
                    value={[roofArea]}
                    onValueChange={(value) => setRoofArea(value[0])}
                    min={100}
                    max={1000}
                    step={50}
                    className="mt-4"
                  />
                </div>

                <Button
                  onClick={calculateSavings}
                  className="w-full bg-linear-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600"
                >
                  Calculate Savings
                </Button>
              </CardContent>
            </Card>

            {/* Results Section */}
            <Card>
              <CardHeader>
                <CardTitle>Your Potential Savings</CardTitle>
              </CardHeader>
              <CardContent>
                {results ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-4 bg-orange-50 rounded-lg">
                      <Zap className="w-8 h-8 text-orange-600" />
                      <div>
                        <p className="text-sm text-gray-600">Recommended System Size</p>
                        <p className="text-2xl font-bold">{results.systemSize} kW</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
                      <TrendingDown className="w-8 h-8 text-green-600" />
                      <div>
                        <p className="text-sm text-gray-600">Annual Savings</p>
                        <p className="text-2xl font-bold">₹{results.annualSavings.toLocaleString()}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
                      <Calendar className="w-8 h-8 text-blue-600" />
                      <div>
                        <p className="text-sm text-gray-600">Payback Period</p>
                        <p className="text-2xl font-bold">{results.paybackPeriod} years</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-lg">
                      <DollarSign className="w-8 h-8 text-purple-600" />
                      <div>
                        <p className="text-sm text-gray-600">25-Year Savings</p>
                        <p className="text-2xl font-bold">₹{results.savings25Years.toLocaleString()}</p>
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <p className="text-sm text-gray-600 mb-2">Estimated System Cost</p>
                      <p className="text-xl font-semibold">₹{results.systemCost.toLocaleString()}</p>
                      <p className="text-sm text-gray-500 mt-2">
                        Available with 0% EMI for 6 months or flexible 5-year payment plans
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    Enter your details and click Calculate to see your potential savings
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
