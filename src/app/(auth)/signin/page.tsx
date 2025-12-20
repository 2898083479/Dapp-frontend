import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const AuthPage = () => {
	return (
		<div className="w-full min-h-screen flex flex-row items-center justify-between">
			<Card className="w-[900px] m-5 shadow-lg backdrop-blur-md bg-transparent rounded-2xl">
				<CardHeader>
					<CardTitle className="text-2xl font-bold text-center">
						登录须知
					</CardTitle>
					<CardDescription className="text-center">
						请仔细阅读以下内容，确认您已充分了解并同意相关条款后再进行登录操作。
					</CardDescription>
				</CardHeader>

				<CardContent className="text-base leading-relaxed space-y-2">
					<ul className="list-disc pl-6 space-y-2">
						<li>
							本系统为去中心化应用（DApp），登录操作将通过区块链钱包（如
							MetaMask、OKX Wallet 等）进行身份验证。
						</li>
						<li>
							请确保您使用的浏览器已正确安装并解锁对应的钱包插件，否则将无法完成登录。
						</li>
						<li>
							登录过程中系统不会收集您的私钥、助记词或敏感个人信息，请务必妥善保管您的钱包安全。
						</li>
						<li>
							所有交易、签名及操作均由您本人授权，DApp
							平台不具备修改或撤销区块链记录的能力。
						</li>
						<li>
							登录即代表您已阅读并同意本平台的《用户协议》和《隐私政策》。
						</li>
					</ul>
				</CardContent>
			</Card>

			<Card className="w-[675px] m-5">
				<CardHeader>
					<CardTitle>登录界面</CardTitle>
					<CardDescription>在这里你可以登入你的Dapp账号</CardDescription>
				</CardHeader>
				<CardContent></CardContent>
				<CardFooter></CardFooter>
			</Card>
		</div>
	);
};

export default AuthPage;
