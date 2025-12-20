import { useState } from "react";
import { useConfig } from "wagmi";
import { useWalletClient, usePublicClient } from "wagmi";
import { ethers } from "ethers";
import { GovernanceABI } from "../contract/GovernanceVote";

const CONTRACT_ADDRESS = "0x";

export default function GovUI() {
	const { data: walletClient } = useWalletClient(); //替代旧版wagmi signer
	const publicClient = usePublicClient(); //替代旧版wagmi provider

	const [proposalId, setProsalId] = useState("");
	const [optionIdx, setOptionIdx] = useState(0);
	const [info, setInfo] = useState(null);

	const provider = new ethers.JsonRpcProvider("0x");

	const vote = async () => {
		if (!walletClient) return alert("请连接钱包");
		const signer = await provider.getSigner();

		const contract = new ethers.Contract(
			CONTRACT_ADDRESS,
			GovernanceABI,
			signer,
		);
		const tx = await contract.vote(Number(proposalId), Number(optionIdx));
		await tx.await();
		alert("投票成功");
	};

	const getVotes = async () => {
		const contract = new ethers.Contract(
			CONTRACT_ADDRESS,
			GovernanceABI,
			provider,
		);
		const v = await contract.getVotes(Number(proposalId), Number(optionIdx));
		alert(`选项 ${optionIdx} 得到 ${v.toString()} 票`);
	};

	const fetchProposal = async () => {
		const contract = new ethers.Contract(
			CONTRACT_ADDRESS,
			GovernanceABI,
			provider,
		);
		const p = await contract.getProposal(Number(proposalId));
		setInfo(p);
	};

	return (
		<div className="w-full flex flex-col gap-3">
			<label htmlFor="proposalId">ProposalId:</label>
			<input
				id="proposalId"
				value={proposalId}
				onChange={(e) => {
					setProsalId(e.target.value);
				}}
				placeholder="Enter proposal Id"
			/>
			<label htmlFor="optionIdx">Option Idx:</label>
			<input
				id="optionid"
				value={optionIdx}
				onChange={(e) => {
					setOptionIdx(Number(e.target.value));
				}}
				placeholder="Enter Option Idx"
			/>
			<div className="flex flex-col gap-6">
				<button onClick={vote}>Vote</button>
				<button onClick={getVotes}>GetVotes</button>
				<button onClick={fetchProposal}>FetchProposal</button>
			</div>

			<pre>{info && JSON.stringify(info, null, 2)}</pre>
		</div>
	);
}
