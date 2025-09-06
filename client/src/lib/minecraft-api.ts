export function getMinecraftSkinUrl(username: string, size: number = 64): string {
  // Try multiple services for better reliability
  return `https://mc-heads.net/avatar/${username}/${size}`;
}

export function getMinecraftHeadUrl(username: string, size: number = 64): string {
  return `https://mc-heads.net/head/${username}/${size}`;
}

export function getDefaultMinecraftSkin(size: number = 64): string {
  // Base64 encoded default Steve skin avatar
  return `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAAdgAAAHYBTnsmCAAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAAFESURBVBiVY/z//z8DJQAggBhIBQABBBZAqQkggBhxAYAAYkQWQAggRlwAIIAYcQGAAGLEBQACiBEXAAggRlwAIIAYcQGAAGLEBQACiBEXAAggRlwAIIAYcQGAAGLEBQACiBEXAAggRlwAIIAYcQGAAGLEBQACiBEXAAggRlwAIIAYcQGAAGLEBQACiBEXAAggRlwAIIAYcQGAAGLEBQACiBEXAAggRlwAIIAYcQGAAGLEBQACiBEXAAggRlwAIIAYcQGAAGJEFkAIIEZcACCAGHEBgABixAUAAogRFwAIIEZcACCAGHEBgABixAUAAogRFwAIIEZcACCAGHEBgABixAUAAogRFwAIIEZcACCAGHEBgABixAUAAogRFwAIIEZcACCAGHEBgABixAUAAogRFwAIIEZcACCAGHEBgABixAUAAogRWQAhgBhxAYAAYiTVBAACDAD+VWF0YAASRQAAAABJRU5ErkJggg==`;
}

export function validateMinecraftUsername(username: string): boolean {
  // Minecraft usernames can be 3-16 characters, alphanumeric and underscores
  const regex = /^[a-zA-Z0-9_]{3,16}$/;
  return regex.test(username);
}
