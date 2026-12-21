import { InstagramIcon, FacebookIcon } from './SocialIcons'

export function Footer() {
    return (
        <footer className="w-full bg-[#F7A93B] text-[#121417]">
            <div className="mx-auto text-center py-4">
                <div className="text-xl mb-2">
                    <h1 className="font-bold">Siga nas redes</h1>
                    <div className="flex justify-center space-x-4 mt-2">
                        <a href="https://www.instagram.com/bonelariadabalsa/" target="_blank" rel="noopener noreferrer" aria-label="Instagram da Bonelaria da Balsa">
                            <InstagramIcon className="h-7 w-7" />
                        </a>
                        <a href="https://www.facebook.com/profile.php?id=61564942813481&locale=pt_BR" target="_blank" rel="noopener noreferrer" aria-label="Facebook da Bonelaria da Balsa">
                            <FacebookIcon className="h-7 w-7" />
                        </a>

                    </div>
                </div>
                <span className="text-sm">© 2023 Bonelaria da Balsa. Todos os direitos reservados.</span>
            </div>
        </footer>
    )
}