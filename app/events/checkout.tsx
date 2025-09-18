import { useRouter, useNavigation } from 'expo-router';
import { View, ScrollView } from 'react-native';
import { useAppStore } from '@/lib/store';
import { Text } from '@/components/ui/text';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Icon } from '@/components/ui/icon';
import { CreditCard, Mail, User, Wallet, Smartphone } from 'lucide-react-native';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';
import { useMemo, useRef, useState } from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Collapsible, CollapsibleContent } from '@/components/ui/collapsible';
import { NativeOnlyAnimatedView } from '@/components/ui/native-only-animated-view';
import { FadeIn, FadeOut, Layout } from 'react-native-reanimated';

export default function CheckoutScreen() {
    const router = useRouter();
    const navigation = useNavigation();
    const { events, ticketDraft, confirmTicketOrder, cancelTicketOrder } = useAppStore();
    const current = useMemo(() => {
        if (!ticketDraft) return null;
        const event = events.find(e => e.id === ticketDraft.eventId);
        if (!event) return null;
        const items = (ticketDraft.items || [])
            .map(i => {
                const type = event.ticketTypes.find(t => t.id === i.ticketTypeId);
                if (!type) return null;
                return { type, quantity: i.quantity };
            })
            .filter(Boolean) as { type: { id: string; name: string; price: number }; quantity: number }[];
        return { event, items };
    }, [ticketDraft, events]);

    const [name, setName] = useState('John Doe');
    const [email, setEmail] = useState('john.doe@example.com');
    const [cardNumber, setCardNumber] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvc, setCvc] = useState('');
    const [saveCard, setSaveCard] = useState(false);
    const [agree, setAgree] = useState(true);
    const [method, setMethod] = useState<'card' | 'gpay' | 'paypal'>('card');
    const [processing, setProcessing] = useState(false);
    const [attemptedPay, setAttemptedPay] = useState(false);
    const expiryRef = useRef<any>(null);
    const cvcRef = useRef<any>(null);

    const safeGoBack = () => {
        const nav: any = navigation as any;
        if (nav?.canGoBack?.()) {
            nav.goBack();
        } else {
            router.replace('/events');
        }
    };

    // Avoid early returns that would change the number/order of hooks across renders.
    // When there is no current draft, we render an empty-state section below instead.

    const total = useMemo(() => {
        if (!current) return 0;
        return current.items.reduce((sum, it) => sum + it.type.price * it.quantity, 0);
    }, [current]);

    const isEmailValid = useMemo(() => /.+@.+\..+/.test(email), [email]);
    const isNameValid = useMemo(() => name.trim().length > 1, [name]);
    const isCardNumberValid = useMemo(() => cardNumber.replace(/\D/g, '').length >= 12, [cardNumber]);
    const isExpiryValid = useMemo(() => /^(0[1-9]|1[0-2])\/(\d{2})$/.test(expiry), [expiry]);
    const isCvcValid = useMemo(() => /^\d{3,4}$/.test(cvc), [cvc]);
    const isCardValid = useMemo(() => isCardNumberValid && isExpiryValid && isCvcValid, [isCardNumberValid, isExpiryValid, isCvcValid]);

    const isReadyToPay = useMemo(() => {
        if (!current) return false;
        if (!isNameValid || !isEmailValid) return false;
        if (method === 'card') return isCardValid && agree;
        return agree;
    }, [current, isNameValid, isEmailValid, method, isCardValid, agree]);



    const handlePay = async (selectedMethod?: 'card' | 'gpay' | 'paypal') => {
        if (selectedMethod) setMethod(selectedMethod);
        const nextMethod = selectedMethod || method;
        setAttemptedPay(true);
        const ready = (() => {
            if (!current) return false;
            if (!isNameValid || !isEmailValid) return false;
            if (nextMethod === 'card') return isCardValid && agree;
            return agree;
        })();
        if (!ready) {
            return;
        }
        setProcessing(true);
        await new Promise(r => setTimeout(r, 800));
        const order = confirmTicketOrder({ name: name || 'Guest', email: isEmailValid ? email : 'guest@example.com' });
        setProcessing(false);
        if (order) router.push('/events/success');
    };

    const formatCardNumber = (input: string) => {
        const digits = input.replace(/\D/g, '').slice(0, 19);
        return digits.replace(/(.{4})/g, '$1 ').trim();
    };

    const formatExpiry = (input: string) => {
        const digits = input.replace(/\D/g, '').slice(0, 4);
        if (digits.length <= 2) return digits;
        return digits.slice(0, 2) + '/' + digits.slice(2);
    };

    const cardDigits = cardNumber.replace(/\D/g, '');
    const cardBrand = useMemo(() => {
        const d = cardDigits;
        if (/^4\d{0,}$/.test(d)) return 'Visa';
        if (/^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))\d{0,}$/.test(d)) return 'Mastercard';
        if (/^3[47]\d{0,}$/.test(d)) return 'Amex';
        if (/^6(?:011|5\d{2})\d{0,}$/.test(d)) return 'Discover';
        if (/^3(?:0[0-5]|[68])\d{0,}$/.test(d)) return 'Diners';
        if (/^(?:2131|1800|35\d{3})\d{0,}$/.test(d)) return 'JCB';
        return d.length > 0 ? 'Card' : '';
    }, [cardDigits]);

    return (
        <View className="flex-1 bg-background">
            <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 160 }}>
                <View className="p-6 gap-6" style={{ maxWidth: 720, width: '100%', alignSelf: 'center' }}>
                    {!current ? (
                        <View className="items-center justify-center py-24 bg-background">
                            <Text className="text-muted-foreground">No tickets selected.</Text>
                            <Button className="mt-4" variant="outline" onPress={safeGoBack}>
                                <Text>Go Back</Text>
                            </Button>
                        </View>
                    ) : (
                        <>
                            <Card>
                                <CardHeader className="pb-0">
                                    <View className="flex-row items-center justify-between">
                                        <CardTitle>1. Order summary</CardTitle>
                                        <Button size="sm" variant="outline" onPress={safeGoBack}>
                                            <Text>Change</Text>
                                        </Button>
                                    </View>
                                </CardHeader>
                                <CardContent className="gap-3 pt-2">
                                    <Text className="text-muted-foreground">{current.event.title}</Text>
                                    <View className="mt-1 gap-2">
                                        {current.items.map((it) => (
                                            <View key={it.type.id} className="flex-row items-center justify-between">
                                                <Text className="text-foreground">{it.type.name} × {it.quantity}</Text>
                                                <Text className="text-foreground">€{it.type.price * it.quantity}</Text>
                                            </View>
                                        ))}
                                    </View>
                                    <Separator className="my-1" />
                                    <View className="flex-row items-center justify-between">
                                        <Text className="text-muted-foreground">Total</Text>
                                        <Text className="text-primary font-semibold">€{total}</Text>
                                    </View>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader className="pb-0">
                                    <CardTitle>2. Contact</CardTitle>
                                </CardHeader>
                                <CardContent className="gap-4 pt-2">
                                    <View className="gap-2">
                                        <View className="flex-row items-center gap-2">
                                            <Icon as={User} className="size-4 text-muted-foreground" />
                                            <Input className="mr-2" placeholder="Full name" value={name} onChangeText={setName} />
                                        </View>
                                        {attemptedPay && !isNameValid && (
                                            <Text className="text-xs text-destructive">Please enter your full name.</Text>
                                        )}
                                    </View>
                                    <View className="gap-2">
                                        <View className="flex-row items-center gap-2">
                                            <Icon as={Mail} className="size-4 text-muted-foreground" />
                                            <Input className="mr-2" placeholder="Email" keyboardType="email-address" value={email} onChangeText={setEmail} />
                                        </View>
                                        {attemptedPay && !isEmailValid && (
                                            <Text className="text-xs text-destructive">Please enter a valid email address.</Text>
                                        )}
                                    </View>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader className="pb-0">
                                    <View className="flex-row items-center justify-between">
                                        <CardTitle>3. Payment</CardTitle>
                                        <Icon as={CreditCard} className="size-4 text-muted-foreground" />
                                    </View>
                                </CardHeader>
                                <CardContent className="gap-4 pt-2">
                                    <Text className="text-sm text-muted-foreground">Payment method</Text>
                                    <RadioGroup value={method} onValueChange={(v) => setMethod((v as 'card' | 'gpay' | 'paypal'))}>
                                        <View className="gap-2">
                                            <View className="flex-row items-center gap-3">
                                                <RadioGroupItem value="card" />
                                                <Icon as={CreditCard} className="size-4 text-muted-foreground" />
                                                <Label><Text className="text-sm text-muted-foreground">Card</Text></Label>
                                            </View>
                                            <Collapsible open={method === 'card'}>
                                                <CollapsibleContent>
                                                    <NativeOnlyAnimatedView entering={FadeIn.duration(180)} exiting={FadeOut.duration(160)} layout={Layout.duration(220)} className="gap-3 ml-7 mt-2">
                                                        <View className="gap-2">
                                                            <Label><Text>Card number</Text></Label>
                                                            <Input
                                                                placeholder="1234 5678 9012 3456"
                                                                keyboardType="number-pad"
                                                                value={cardNumber}
                                                                onChangeText={(t) => {
                                                                    const next = formatCardNumber(t);
                                                                    setCardNumber(next);
                                                                    if (next.replace(/\D/g, '').length >= 16) {
                                                                        expiryRef.current?.focus?.();
                                                                    }
                                                                }}
                                                            />
                                                            {!!cardBrand && (
                                                                <Text className="text-xs text-muted-foreground">{cardBrand}</Text>
                                                            )}
                                                            {attemptedPay && !isCardNumberValid && (
                                                                <Text className="text-xs text-destructive">Enter a valid card number.</Text>
                                                            )}
                                                        </View>
                                                        <View className="flex-row gap-3">
                                                            <View className="flex-1 gap-2">
                                                                <Label><Text>Expiry</Text></Label>
                                                                <Input
                                                                    ref={expiryRef}
                                                                    placeholder="MM/YY"
                                                                    keyboardType="number-pad"
                                                                    value={expiry}
                                                                    onChangeText={(t) => {
                                                                        const next = formatExpiry(t);
                                                                        setExpiry(next);
                                                                        if (/^(0[1-9]|1[0-2])\/(\d{2})$/.test(next)) {
                                                                            cvcRef.current?.focus?.();
                                                                        }
                                                                    }}
                                                                />
                                                                {attemptedPay && !isExpiryValid && (
                                                                    <Text className="text-xs text-destructive">Enter a valid expiry (MM/YY).</Text>
                                                                )}
                                                            </View>
                                                            <View className="flex-1 gap-2">
                                                                <Label><Text>CVC</Text></Label>
                                                                <Input ref={cvcRef} placeholder="123" keyboardType="number-pad" value={cvc} onChangeText={setCvc} />
                                                                {attemptedPay && !isCvcValid && (
                                                                    <Text className="text-xs text-destructive">Enter a valid CVC.</Text>
                                                                )}
                                                            </View>
                                                        </View>
                                                        <View className="flex-row items-center gap-2">
                                                            <Checkbox checked={saveCard} onCheckedChange={(v: boolean) => setSaveCard(v)} />
                                                            <Text className="text-xs text-muted-foreground">Save card for faster checkout</Text>
                                                        </View>
                                                    </NativeOnlyAnimatedView>
                                                </CollapsibleContent>
                                            </Collapsible>
                                        </View>
                                        <Separator className="my-2" />
                                        <View className="flex-row items-center gap-3">
                                            <RadioGroupItem value="gpay" />
                                            <Icon as={Smartphone} className="size-4 text-muted-foreground" />
                                            <Label><Text className="text-sm text-muted-foreground">Google Pay</Text></Label>
                                        </View>
                                        <Separator className="my-2" />
                                        <View className="flex-row items-center gap-3">
                                            <RadioGroupItem value="paypal" />
                                            <Icon as={Wallet} className="size-4 text-muted-foreground" />
                                            <Label><Text className="text-sm text-muted-foreground">PayPal</Text></Label>
                                        </View>
                                    </RadioGroup>



                                    <View className="flex-row items-start gap-2 mt-4">
                                        <Checkbox checked={agree} onCheckedChange={(v: boolean) => setAgree(v)} />
                                        <Text className="text-xs text-muted-foreground flex-1">I agree to the Terms and Refund Policy.</Text>
                                    </View>
                                    {processing && method === 'card' && !isCardValid && (
                                        <Text className="text-xs text-destructive">Please enter a valid card number, expiry and CVC.</Text>
                                    )}
                                    {processing && (!name || !isEmailValid) && (
                                        <Text className="text-xs text-destructive">Please provide a valid name and email.</Text>
                                    )}
                                </CardContent>
                            </Card>
                        </>
                    )}
                </View>
            </ScrollView>

            <View className="absolute left-0 right-0 bottom-0 bg-card border-t border-border">
                <View className="flex-row items-center justify-between p-4 gap-3" style={{ maxWidth: 720, width: '100%', alignSelf: 'center' }}>
                    <View>
                        <Text className="text-sm text-muted-foreground">Total</Text>
                        <Text className="font-semibold text-card-foreground">€{total}</Text>
                    </View>
                    <View className="flex-row gap-2 flex-1 justify-end">
                        <Button variant="outline" onPress={() => { cancelTicketOrder(); safeGoBack(); }}>
                            <Text>Cancel</Text>
                        </Button>
                        <Button disabled={!isReadyToPay || processing || !current} onPress={() => handlePay()}>
                            <Text>{processing ? 'Processing…' : 'Pay'}</Text>
                        </Button>
                    </View>
                </View>
            </View>
        </View>
    );
}


