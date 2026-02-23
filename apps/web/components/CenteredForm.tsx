import Image from "next/image";
import Link from "next/link";
import React, { ReactNode } from "react";
import { Trans } from "next-i18next";

interface Props {
  text?: string;
  children: ReactNode;
  "data-testid"?: string;
}

export default function CenteredForm({
  text,
  children,
  "data-testid": dataTestId,
}: Props) {
  return (
    <div
      className="absolute top-0 bottom-0 left-0 right-0 flex justify-center items-center p-5"
      data-testid={dataTestId}
    >
      <div className="m-auto flex flex-col gap-2 w-full">
        <div className="mx-auto flex items-center gap-3 select-none">
          <Image
            src={"/icon.png"}
            width={128}
            height={128}
            alt="ITSLink Icon"
            className="h-10 w-10"
            priority
          />
          <span className="text-4xl font-semibold leading-none text-base-content">
            ITSLink
          </span>
        </div>
        {text && (
          <p className="text-lg max-w-[30rem] min-w-80 w-full mx-auto font-semibold px-2 text-center">
            {text}
          </p>
        )}
        {children}
        <p className="text-center text-xs text-neutral mb-5">
          <Trans
            values={{ date: new Date().getFullYear() }}
            i18nKey="all_rights_reserved"
            components={[
              <Link
                href="https://linkwarden.app"
                className="font-semibold"
                key="linkwarden-website-key"
              />,
            ]}
          />
        </p>
      </div>
    </div>
  );
}
