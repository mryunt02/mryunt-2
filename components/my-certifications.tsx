"use client";

import React from "react";
import { Card, CardContent, CardHeader } from "./ui/card";
import { certificates } from "@/certifications";
import Image from "next/image";
import { Badge } from "./ui/badge";
import { useTranslations } from "next-intl";

const MyCertifications = () => {
  const t = useTranslations("Certifications");

  return (
    <Card className="my-3">
      <CardHeader className="pl-4 pt-4 pb-0 sm:pl-8 sm:pt-8 sm:pb-8">
        <h1 className="text-lg sm:text-4xl pt-3 sm:static sm:pt-0 text-[#D7721D] mb-4 sm:mb-0">
          {t("title")}
        </h1>
      </CardHeader>
      <CardContent className="gap-5 px-4 sm:px-8">
        {certificates.map((cert) => (
          <div key={cert.id} className="flex gap-2 items-start border-b py-4">
            <Image
              src={cert.logo}
              alt="company-icon"
              width={50}
              height={50}
              className="h-[50px] rounded-lg" // Updated hover effect
            />
            <div className="flex flex-col min-w-[200px]">
              <h2 className="font-semibold mb-1">
                {t(`items.${cert.id}.title`)}
              </h2>
              <p className="text-sm">{t(`items.${cert.id}.company`)}</p>
              <p className="text-sm text-[#A9A9A9]">
                {t("issued")} {t(`items.${cert.id}.date`)}
              </p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default MyCertifications;
