/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, MapPin, Award, ShieldAlert, Heart, Info } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#F4F3ED] text-[#6B695E] border-t border-[#E8E6D9] font-sans mt-16" id="app-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        
        {/* Top footer row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="font-serif font-semibold text-lg text-[#4A5D48] tracking-tight">ELITE REHAB CENTRE</span>
            </div>
            <p className="text-xs text-[#7A7870] max-w-sm leading-relaxed">
              Empowering Abilities, Enriching Lives. Providing highly personalized speech therapies, sensory training, and behavioral adjustments in Chennai, Valasaravakkam.
            </p>
            <div className="text-[#4A5D48] text-xs font-serif font-medium pt-1 italic">
              "Recovery is Possible. Renewal is Powerful. You are Not Alone. 🌿"
            </div>
          </div>

          <div className="space-y-3">
            <h5 className="text-[#2C2B26] text-xs font-bold uppercase tracking-wider font-mono">Location Contacts</h5>
            <ul className="space-y-2 text-xs text-[#7A7870]">
              <li className="flex gap-2 items-start">
                <MapPin className="w-4 h-4 text-[#8BA888] shrink-0 mt-0.5" />
                <span>Chennai Valasaravakkam, Tamil Nadu, India.</span>
              </li>
              <li className="flex gap-2 items-center">
                <Phone className="w-4 h-4 text-[#8BA888] shrink-0" />
                <a href="tel:7305969724" className="hover:underline font-mono text-[#2C2B26] font-medium">73059 69724</a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="text-[#2C2B26] text-xs font-bold uppercase tracking-wider font-mono">Center Credentials</h5>
            <ul className="space-y-2 text-xs text-[#7A7870]">
              <li className="flex gap-2 items-center">
                <Award className="w-4 h-4 text-[#8BA888] shrink-0" />
                <span>Experienced Clinical Advisors</span>
              </li>
              <li className="flex gap-2 items-center">
                <ShieldAlert className="w-4 h-4 text-[#8BA888] shrink-0" />
                <span>Strict Safeguarding Standards</span>
              </li>
              <li className="flex gap-2 items-center">
                <Info className="w-4 h-4 text-[#8BA888] shrink-0" />
                <span>Every Step Towards Independence Matters</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom footer row */}
        <div className="border-t border-[#E8E6D9] pt-6 text-center text-[11px] text-[#A3A194] flex flex-col sm:flex-row justify-between items-center gap-4 font-medium">
          <div>
            &copy; {new Date().getFullYear()} Elite Rehab Centre Chennai. &mdash; All Rights Reserved.
          </div>
          <div className="flex gap-4 text-[#7A7870] font-bold uppercase tracking-widest text-[9px] sm:text-[10px]">
            <span className="hover:underline cursor-pointer hover:text-[#4A5D48]">Privacy Charter</span>
            <span>•</span>
            <span className="hover:underline cursor-pointer hover:text-[#4A5D48]">Treatment Safeguards</span>
            <span>•</span>
            <span className="hover:underline cursor-pointer hover:text-[#4A5D48]">Location Map</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
