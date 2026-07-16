"use client";

import React from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { FilterPopoverContent } from "./FilterPopoverContent";
import { useMarketingCampaign } from "@/app/(auth)/marketing/actions/MarketingContext";
import { ClientAvatar } from "@/components/ui/client-avatar";
import { getFullName } from "@/lib/utils";

export default function CampaignStep2Audience({ type }) {
  const campaign = useMarketingCampaign(type);

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex items-center gap-2">
        <SearchBox campaign={campaign} />
        <FilterPopover campaign={campaign} type={type} />
      </div>

      <AudienceSummary campaign={campaign} />
      <ClientList campaign={campaign} />
    </div>
  );
}

function SearchBox({ campaign }) {
  const { clientSearch, setClientSearch } = campaign;

  return (
    <div className="relative flex-1">
      <Search
        className="absolute top-1/2 left-3 z-50 -translate-y-1/2 text-neutral-400"
        size={15}
      />
      <Input
        placeholder="Search clients..."
        className="h-11 pl-9"
        value={clientSearch}
        onChange={(value) => setClientSearch(value)}
      />
    </div>
  );
}

function FilterPopover({ campaign, type }) {
  const { isFilterPopoverOpen, setFilterPopoverOpen } = campaign;

  return (
    <Popover open={isFilterPopoverOpen} onOpenChange={setFilterPopoverOpen}>
      <PopoverTrigger asChild>
        <button className="h-11 rounded-sm border px-4">Filters</button>
      </PopoverTrigger>
      <PopoverContent className="w-[380px] p-0">
        <FilterPopoverContent
          type={type}
          onClose={() => setFilterPopoverOpen(false)}
        />
      </PopoverContent>
    </Popover>
  );
}

function AudienceSummary({ campaign }) {
  const { audienceSummary, filteredClients, toggleAllClients } = campaign;
  const { allSelected, selectionLabel } = audienceSummary;

  return (
    <div className="flex items-center justify-between px-1 pt-4">
      <div
        className="flex cursor-pointer items-center gap-2 select-none"
        onClick={toggleAllClients}
      >
        <Checkbox checked={allSelected} onCheckedChange={toggleAllClients} />
        <label className="cursor-pointer text-sm font-medium text-neutral-700">
          {selectionLabel}
        </label>
      </div>
      <span className="text-sm text-neutral-700">
        Active ({filteredClients.length})
      </span>
    </div>
  );
}

function ClientList({ campaign }) {
  const { filteredClients } = campaign;

  return (
    <ScrollArea className="h-[500px] pr-1">
      <div className="mb-10 flex flex-col gap-3">
        {filteredClients.length === 0 ? (
          <p className="py-10 text-center text-sm text-neutral-400">
            No clients found
          </p>
        ) : (
          filteredClients.map((client) => (
            <ClientRow key={client.id} campaign={campaign} client={client} />
          ))
        )}
      </div>
    </ScrollArea>
  );
}

function ClientRow({ campaign, client }) {
  const { toggleClient } = campaign;
  const view = getClientView(campaign, client);
  const { fullName, isChecked, rowClassName } = view;
  const { phone, email, profile_image, id } = client;

  return (
    <div onClick={() => toggleClient(id)} className={rowClassName}>
      <div className="flex min-w-0 items-center gap-3">
        <ClientAvatar imageUrl={profile_image} name={fullName} size="md" />

        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-neutral-800">
            {fullName}
          </p>
          <p className="truncate text-xs text-neutral-500">
            {phone} - {email}
          </p>
        </div>
      </div>
      <Checkbox
        checked={isChecked}
        onCheckedChange={() => toggleClient(id)}
        onClick={(event) => event.stopPropagation()}
        className="ml-3 flex-shrink-0"
      />
    </div>
  );
}

function getClientView(campaign, client) {
  const { selectedClientIds } = campaign;
  const isChecked = selectedClientIds.includes(client.id);

  return {
    isChecked,
    fullName: getFullName(client?.first_name, client?.last_name),
    rowClassName: `flex items-center justify-between px-3 py-3 rounded-lg border cursor-pointer transition-colors ${
      isChecked
        ? "bg-neutral-50 border-neutral-200"
        : "border-transparent hover:bg-neutral-50"
    }`,
  };
}
