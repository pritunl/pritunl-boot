export const BaseUrl = "https://boot.pritunl.com"
export const BaseUrlInsecure = "http://boot.pritunl.com"

export interface Distro {
	repo_url: string
	repo_conf: string
	kernel_url: string
	kernel_hash: string
	initrd_url: string
	initrd_hash: string
	stage2_url?: string
	stage2_hash?: string
}

export const Distros: Record<string, Distro> = {
	"almalinux10": {
		repo_url: "https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/",
		repo_conf: `url --url="https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/"
repo --name="AppStream" --baseurl="https://repo.almalinux.org/almalinux/10/AppStream/x86_64/os/"`,
		kernel_url: "https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/images/pxeboot/vmlinuz",
		kernel_hash: "3cfeda58301d7094e9298844f8818d94bca67b661ed0e18438f5c21e73ab55d0",
		initrd_url: "https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/images/pxeboot/initrd.img",
		initrd_hash: "0c3ce9606455cbabcece631322491da4640cb1b869e2fb2f0307365e7493bc26",
	},
	"oraclelinux10": {
		repo_url: "https://yum.oracle.com/repo/OracleLinux/OL10/baseos/latest/x86_64/",
		repo_conf: `url --url="https://yum.oracle.com/repo/OracleLinux/OL10/baseos/latest/x86_64/"
repo --name="ol10_UEKR8" --baseurl="https://yum.oracle.com/repo/OracleLinux/OL10/UEKR8/x86_64/"
repo --name="ol10_appstream" --baseurl="https://yum.oracle.com/repo/OracleLinux/OL10/appstream/x86_64/"`,
		kernel_url: "https://pxe.pritunl.com/oraclelinux10/images/pxeboot/vmlinuz",
		kernel_hash: "0d44c2bceb3e22a717cb264817db83f5f5ef837e4bab412b1a74453fb3e8df0a",
		initrd_url: "https://pxe.pritunl.com/oraclelinux10/images/pxeboot/initrd.img",
		initrd_hash: "d75f1a5ff65b5837a92402ac2402e915a43e7dedbe9f489e24248254a9677577",
		stage2_url: "https://pxe.pritunl.com/oraclelinux10",
		stage2_hash: "dc4537c3f2bc86c29d58be161dcc74e8bb1e0277f0ebe2afebc8d51182395a47",
	},
	"rockylinux10": {
		repo_url: "https://dl.rockylinux.org/pub/rocky/10/BaseOS/x86_64/os/",
		repo_conf: `url --url="https://dl.rockylinux.org/pub/rocky/10/BaseOS/x86_64/os/"
repo --name="AppStream" --baseurl="https://dl.rockylinux.org/pub/rocky/10/AppStream/x86_64/os/"`,
		kernel_url: "https://dl.rockylinux.org/pub/rocky/10/BaseOS/x86_64/os/images/pxeboot/vmlinuz",
		kernel_hash: "5145d92a92ffcb35f3b4396bc34c043b9f7b639309956faffacc3952db47d014",
		initrd_url: "https://dl.rockylinux.org/pub/rocky/10/BaseOS/x86_64/os/images/pxeboot/initrd.img",
		initrd_hash: "379db45680c53d8a2d297025d680ddd523a52725f0ba226bc0fad9c985309dc0",
	},
	"fedora44": {
		repo_url: "https://iad.mirror.rackspace.com/fedora/releases/44/Server/x86_64/os/",
		repo_conf: `url --url="https://iad.mirror.rackspace.com/fedora/releases/44/Server/x86_64/os/"
repo --name="updates" --baseurl="https://iad.mirror.rackspace.com/fedora/updates/44/Everything/x86_64/"`,
		kernel_url: "https://iad.mirror.rackspace.com/fedora/releases/44/Server/x86_64/os/images/pxeboot/vmlinuz",
		kernel_hash: "4b37e4e542a62c580c751787848be6c99e6f908f6712c8c6da85516b8d541de2",
		initrd_url: "https://iad.mirror.rackspace.com/fedora/releases/44/Server/x86_64/os/images/pxeboot/initrd.img",
		initrd_hash: "dec8bd9bf9238a34c6b3df465ee4ebae16b5313560b5bc6bab817d3fb18fb0fc",
	},
	"fedora45": {
		repo_url: "https://iad.mirror.rackspace.com/fedora/releases/45/Server/x86_64/os/",
		repo_conf: `url --url="https://iad.mirror.rackspace.com/fedora/releases/45/Server/x86_64/os/"
repo --name="updates" --baseurl="https://iad.mirror.rackspace.com/fedora/updates/45/Everything/x86_64/"`,
		kernel_url: "https://iad.mirror.rackspace.com/fedora/releases/45/Server/x86_64/os/images/pxeboot/vmlinuz",
		kernel_hash: "3de692df9e8d14d8dc3c0d935ec4c04fbe9231d8bdc18aeda1b6f0e20c7a1d1c",
		initrd_url: "https://iad.mirror.rackspace.com/fedora/releases/45/Server/x86_64/os/images/pxeboot/initrd.img",
		initrd_hash: "128c27b232e889e79fcec3466b71a4031df09752b30a7daaacea7bde047d51dd",
	},
}

export const IpxeUrl = "https://pxe.pritunl.com/ipxe.iso"
export const IpxeHash = "65c60cffe1f578ffa7ce909e3e1ac57fe7eae241cf274194b45d19c89f7391de"
