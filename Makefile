.PHONY: dev build preview install clean

install:
	pnpm install

dev:
	pnpm dev

build:
	pnpm build

preview: build
	pnpm dlx serve out

clean:
	rm -rf .next out node_modules
