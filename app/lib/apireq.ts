import { STORYBLOK_VERSION } from "@/lib/storyblok-version";
import { getStoryblokApi } from "@storyblok/react";
import { notFound, redirect } from "next/navigation";
import { REVALIDATE_SECONDS } from "@/lib/cache";

export async function GetOgonOperationer() {
  let sbParams = {
    version: STORYBLOK_VERSION,
    starts_with: "ogonoperationer",
    token: process.env.STORYBLOK_TOKEN,
    language: process.env.STORYBLOCK_LANG,
  };

  const client = getStoryblokApi();
  try {
    const data = await client.get(`cdn/stories/`, sbParams);

    if (!data) {
      throw new Error("Not Found");
    }

    return data.data;
  } catch (error: any) {
    if (error?.status === 404 || error?.response?.status === 404) {
      notFound();
    }
    if (error.response && error.response.status === 500) {
      redirect("/500");
    } else {
      throw error;
    }
  }
}

export async function GetLinsOperationer() {
  let sbParams = {
    version: STORYBLOK_VERSION,
    starts_with: "linsoperationer",
    token: process.env.STORYBLOK_TOKEN,
    language: process.env.STORYBLOCK_LANG,
  };

  const client = getStoryblokApi();
  try {
    const data = await client.get(`cdn/stories/`, sbParams);

    if (!data) {
      throw new Error("Not Found");
    }

    return data.data;
  } catch (error: any) {
    if (error?.status === 404 || error?.response?.status === 404) {
      notFound();
    }
    if (error.response && error.response.status === 500) {
      redirect("/500");
    } else {
      throw error;
    }
  }
}

export const GetAllLinsOperations = async () => {
  let sbParams = {
    version: STORYBLOK_VERSION,
    starts_with: "linsoperationer",
    token: process.env.STORYBLOK_TOKEN,
    language: process.env.STORYBLOCK_LANG,
  };

  const client = getStoryblokApi();
  try {
    const data = await client.get(`cdn/stories/`, sbParams);

    if (!data) {
      throw new Error("Not Found");
    }

    return data.data;
  } catch (error: any) {
    if (error?.status === 404 || error?.response?.status === 404) {
      notFound();
    }
    if (error.response && error.response.status === 500) {
      redirect("/500");
    } else {
      throw error;
    }
  }
};

export const getAllPosts = async () => {
  let sbParams = {
    version: STORYBLOK_VERSION,
    starts_with: "blog",
    token: process.env.STORYBLOK_TOKEN,
    language: process.env.STORYBLOCK_LANG,
  };

  const client = getStoryblokApi();
  const data = await client.get(`cdn/stories/`, sbParams);
  return data.data;
};

export const GetGenerlSettings = async () => {
  const token = process.env.STORYBLOK_TOKEN;
  const language = process.env.STORYBLOCK_LANG;

  if (!token) {
    throw new Error("STORYBLOK_TOKEN saknas");
  }

  const searchParams = new URLSearchParams({
    token,
    version: "published",
  });

  if (language) {
    searchParams.set("language", language);
  }

  const response = await fetch(
    `https://api.storyblok.com/v2/cdn/stories/generalsettings?${searchParams.toString()}`,
    { next: { revalidate: REVALIDATE_SECONDS } }
  );

  if (!response.ok) {
    throw new Error(
      `GeneralSettings kunde inte hämtas: ${response.status} ${response.statusText}`
    );
  }

  const data = await response.json();


  return data;
};

export const GetOgonLaser = async () => {
  let sbParams = {
    version: STORYBLOK_VERSION,
    token: process.env.STORYBLOK_TOKEN,
    language: process.env.STORYBLOCK_LANG,
  };

  const client = getStoryblokApi();
  try {
    const data = await client.get(`cdn/stories/ogonlaser/`, sbParams);

    if (!data) {
      throw new Error("Not Found");
    }

    return data.data;
  } catch (error: any) {
    if (error?.status === 404 || error?.response?.status === 404) {
      notFound();
    }
    if (error.response && error.response.status === 500) {
      redirect("/500");
    } else {
      throw error;
    }
  }
};

export const GetLinsOperation = async () => {
  let sbParams = {
    version: STORYBLOK_VERSION,
    token: process.env.STORYBLOK_TOKEN,
    language: process.env.STORYBLOCK_LANG,
  };

  const client = getStoryblokApi();

  try {
    const data = await client.get(`cdn/stories/linsoperation`, sbParams);

    if (!data) {
      throw new Error("Not Found");
    }

    return data.data;
  } catch (error: any) {
    if (error?.status === 404 || error?.response?.status === 404) {
      notFound();
    }
    if (error.response && error.response.status === 500) {
      redirect("/500");
    } else {
      throw error;
    }
  }
};

export const GetBlog = async (slug: string) => {
  let sbParams = {
    version: STORYBLOK_VERSION,
    token: process.env.STORYBLOK_TOKEN,
    language: process.env.STORYBLOCK_LANG,
  };

  const client = getStoryblokApi();
  try {
    const data = await client.get(`cdn/stories/blog/${slug}`, sbParams);

    if (!data) {
      throw new Error("Not Found");
    }

    return data.data;
  } catch (error: any) {
    if (error?.status === 404 || error?.response?.status === 404) {
      notFound();
    }
    if (error.response && error.response.status === 500) {
      redirect("/500");
    } else {
      throw error;
    }
  }
};

export const GetBehandlingarSlug = async (slug: string) => {
  let sbParams = {
    version: STORYBLOK_VERSION,
    token: process.env.STORYBLOK_TOKEN,
    language: process.env.STORYBLOCK_LANG,
  };

  const client = getStoryblokApi();
  try {
    const data = await client.get(
      `cdn/stories/ogonoperationer/${slug}`,
      sbParams
    );

    if (!data) {
      throw new Error("Not Found");
    }

    return data.data;
  } catch (error: any) {
    if (error?.status === 404 || error?.response?.status === 404) {
      notFound();
    }
    if (error.response && error.response.status === 500) {
      redirect("/500");
    } else {
      throw error;
    }
  }
};

export const GetLinsBehandlingarSlug = async (slug: string) => {
  let sbParams = {
    version: STORYBLOK_VERSION,
    token: process.env.STORYBLOK_TOKEN,
    language: process.env.STORYBLOCK_LANG,
  };

  const client = getStoryblokApi();
  try {
    const data = await client.get(
      `cdn/stories/linsoperationer/${slug}`,
      sbParams
    );

    if (!data) {
      throw new Error("Not Found");
    }

    return data.data;
  } catch (error: any) {
    if (error?.status === 404 || error?.response?.status === 404) {
      notFound();
    }
    if (error.response && error.response.status === 500) {
      redirect("/500");
    } else {
      throw error;
    }
  }
};
