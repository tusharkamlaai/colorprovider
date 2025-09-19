"use client";

// components/ColorPaletteGenerator.jsx
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

const ColorPaletteGenerator = () => {
  const [hue, setHue] = useState(200);
  const [saturation, setSaturation] = useState(50);
  const [lightness, setLightness] = useState(50);
  const [palette, setPalette] = useState([]);
  const [colorFormat, setColorFormat] = useState("hex");
  const [copiedIndex, setCopiedIndex] = useState(null);

  // Generate color palette based on base HSL values
  useEffect(() => {
    const newPalette = [];
    // Generate 5 colors with varying lightness
    for (let i = 0; i < 5; i++) {
      const l =
        i === 2
          ? lightness
          : Math.max(5, Math.min(95, lightness + (i - 2) * 15));
      const color = `hsl(${hue}, ${saturation}%, ${l}%)`;
      newPalette.push(color);
    }
    setPalette(newPalette);
  }, [hue, saturation, lightness]);

  // Convert HSL to Hex
  const hslToHex = (h, s, l) => {
    l /= 100;
    const a = (s * Math.min(l, 1 - l)) / 100;
    const f = (n) => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color)
        .toString(16)
        .padStart(2, "0");
    };
    return `#${f(0)}${f(8)}${f(4)}`;
  };

  // Convert HSL to RGB
  const hslToRgb = (h, s, l) => {
    l /= 100;
    const a = (s * Math.min(l, 1 - l)) / 100;
    const f = (n) => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color);
    };
    return `rgb(${f(0)}, ${f(8)}, ${f(4)})`;
  };

  // Format color based on selected format
  const formatColor = (color, index) => {
    const [h, s, l] = color.match(/\d+/g).map(Number);

    switch (colorFormat) {
      case "hex":
        return hslToHex(h, s, l);
      case "rgb":
        return hslToRgb(h, s, l);
      case "hsl":
      default:
        return color;
    }
  };

  // Copy color to clipboard
  const copyToClipboard = (color, index) => {
    navigator.clipboard.writeText(color);
    setCopiedIndex(index);
    toast.success("Code copied to clipboard!");
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Professional Color Palette Generator
        </h1>
        <p className="text-gray-600 mb-6">
          Create beautiful, harmonious color schemes for your website
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div>
            <label
              htmlFor="hue"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Hue: {hue}°
            </label>
            <input
              id="hue"
              type="range"
              min="0"
              max="360"
              value={hue}
              onChange={(e) => setHue(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="mt-1 text-xs text-gray-500">
              Adjust the base color
            </div>
          </div>

          <div>
            <label
              htmlFor="saturation"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Saturation: {saturation}%
            </label>
            <input
              id="saturation"
              type="range"
              min="0"
              max="100"
              value={saturation}
              onChange={(e) => setSaturation(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="mt-1 text-xs text-gray-500">
              Adjust color intensity
            </div>
          </div>

          <div>
            <label
              htmlFor="lightness"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Lightness: {lightness}%
            </label>
            <input
              id="lightness"
              type="range"
              min="0"
              max="100"
              value={lightness}
              onChange={(e) => setLightness(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="mt-1 text-xs text-gray-500">Adjust brightness</div>
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Color Format
          </label>
          <div className="flex space-x-4">
            {["hex", "rgb", "hsl"].map((format) => (
              <button
                key={format}
                onClick={() => setColorFormat(format)}
                className={`px-4 py-2 rounded-md text-sm font-medium ${
                  colorFormat === format
                    ? "bg-blue-100 text-blue-700"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {format.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 mb-8">
          {palette.map((color, index) => (
            <div key={index} className="rounded-lg overflow-hidden shadow-md">
              <div
                className="h-24 w-full flex items-center justify-center cursor-pointer"
                style={{ backgroundColor: color }}
                onClick={() =>
                  copyToClipboard(formatColor(color, index), index)
                }
              >
                <span className="text-xs font-semibold bg-white bg-opacity-80 px-2 py-1 rounded">
                  {copiedIndex === index ? "Copied!" : "Click to copy"}
                </span>
              </div>
              <div className="p-3 bg-white">
                <div className="text-sm font-medium text-gray-900 mb-1">
                  {formatColor(color, index)}
                </div>
                <div className="text-xs text-gray-500">
                  {index === 0
                    ? "Lightest"
                    : index === 1
                    ? "Light"
                    : index === 2
                    ? "Base"
                    : index === 3
                    ? "Dark"
                    : "Darkest"}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gray-100 p-4 rounded-lg">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            How to Use These Colors
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <h3 className="font-medium text-gray-700 mb-1">Primary Color</h3>
              <p className="text-gray-600">
                Use the middle color for primary buttons, links, and important
                elements.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-gray-700 mb-1">Backgrounds</h3>
              <p className="text-gray-600">
                Use lighter colors for backgrounds and darker colors for text.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-gray-700 mb-1">Accents</h3>
              <p className="text-gray-600">
                Use the other shades for hover states, borders, and accents.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ColorPaletteGenerator;
