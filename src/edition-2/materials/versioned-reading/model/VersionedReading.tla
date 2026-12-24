---- MODULE VersionedReading ----
\* Original teaching model. No TLC result is asserted in this package.
CONSTANTS Revisions, Readers, First, None
ASSUME /\ First \in Revisions
       /\ None \notin Revisions
VARIABLES current, retained, issued, binding
vars == <<current, retained, issued, binding>>

Init == /\ current = First
        /\ retained = {First}
        /\ issued = {First}
        /\ binding = [r \in Readers |-> None]

Publish(v) == /\ v \in Revisions \ issued
              /\ current' = v
              /\ retained' = retained \cup {v}
              /\ issued' = issued \cup {v}
              /\ UNCHANGED binding

Begin(r) == /\ binding[r] = None
            /\ current \in retained
            /\ binding' = [binding EXCEPT ![r] = current]
            /\ UNCHANGED <<current, retained, issued>>

End(r) == /\ binding[r] # None
          /\ binding' = [binding EXCEPT ![r] = None]
          /\ UNCHANGED <<current, retained, issued>>

Collect(v) == /\ v \in retained
              /\ v # current
              /\ \A r \in Readers : binding[r] # v
              /\ retained' = retained \ {v}
              /\ UNCHANGED <<current, issued, binding>>

Next == \/ \E v \in Revisions : Publish(v)
        \/ \E r \in Readers : Begin(r)
        \/ \E r \in Readers : End(r)
        \/ \E v \in Revisions : Collect(v)

TypeOK == /\ current \in Revisions
          /\ retained \subseteq issued
          /\ issued \subseteq Revisions
          /\ binding \in [Readers -> (Revisions \cup {None})]

CurrentRetained == current \in retained
ActiveRetained == \A r \in Readers :
                  binding[r] # None => binding[r] \in retained

StableBinding == \A r \in Readers :
                (binding[r] # None /\ binding'[r] # None)
                => binding'[r] = binding[r]

Spec == Init /\ [][Next]_vars
StableBehavior == [][StableBinding]_vars
====
