import { CircleX, SearchIcon } from "lucide-react";

import { useRouter, useSearchParams } from "next/navigation";
import React, { useCallback } from "react";

export const Search = () => {
  const router = useRouter();
  const searchParams = useSearchParams()
  const query = searchParams?.get('q') ?? ''

  const handleSearch = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      if (query.trim()) {
        router.push(`/blog?q=${encodeURIComponent(query)}`);
      }
    },
    [query, router],
  );

  function handleQueryChange(event: React.ChangeEvent<HTMLInputElement>) {
    const newQuery = event.target.value;

    router.push(`/blog?q=${encodeURIComponent(newQuery)}`, {
      scroll: false,
    });
  }

  function resetSearch() {
    router.push("/blog", {
      scroll: false,
    });
  }

  return (
    <form onSubmit={handleSearch} className="relative group w-full md:w-60">
      <SearchIcon
        className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors duration-200 group-focus-within:text-blue-300 ${query ? "text-blue-300" : "text-gray-300"}`}
        width={16}
        height={16}
      />

      <input
        type="text"
        value={ query || "" }
        onChange={ handleQueryChange }
        className="w-full h-10 md:w-60 bg-transparent border border-gray-400 pl-9 text-gray-100 rounded-md text-body-sm outline-none transition-all duration-200 focus-within:border-blue-300 focus-within:ring-1 focus-within:ring-blue-300 placeholder:text-gray-300 placeholder:text-body-sm"
        placeholder="Buscar..."
      />

      { query && (
        <CircleX
          className="text-gray-300 absolute top-1/2 -translate-y-1/2 right-3 hover:cursor-pointer hover:text-red-700 transition-colors duration-200"
          width={16}
          height={16}
          onClick={resetSearch}
        />
      )}
    </form>
  );
};
